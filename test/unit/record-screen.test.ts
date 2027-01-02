import assert from 'node:assert/strict';
import path from 'node:path';
import {describe, it, mock} from 'node:test';

import {fs, logger, tempDir} from 'appium/support.js';

import {ScreenRecorder} from '../../lib/commands/record-screen.js';
import {SafariDriver} from '../../lib/driver.js';
import {simulatorApi} from '../../lib/simulator.js';

const log = logger.getLogger('ScreenRecorderTest');

function createDeferred<T = void>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return {promise, resolve, reject};
}

describe('ScreenRecorder', () => {
  it('should delete recorded video file on stop(true) even after recording already stopped', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'recorded.mp4');
    try {
      await fs.writeFile(videoPath, 'video-bytes');
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      let stopCalls = 0;
      (recorder as any).sim = {
        startVideoRecording: async () => {},
        stopVideoRecording: async () => {
          stopCalls += 1;
        },
      };

      await recorder.start();
      assert.equal(recorder.isRunning, true);

      // Normal stop (e.g. stopRecordingScreen or timeLimit timeout) keeps the file on disk
      const savedPath = await recorder.stop(false);
      assert.equal(savedPath, videoPath);
      assert.equal(recorder.isRunning, false);
      assert.equal(stopCalls, 1);
      assert.equal(await fs.exists(videoPath), true);

      // Subsequent force stop (e.g. deleteSession or starting a new recording) must clean up the file
      const forcedResult = await recorder.stop(true);
      assert.equal(forcedResult, '');
      assert.equal(stopCalls, 1);
      assert.equal(await fs.exists(videoPath), false);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should not throw and should still delete video file when stop(true) fails natively', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'failed-stop.mp4');
    try {
      await fs.writeFile(videoPath, 'video-bytes');
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {},
        stopVideoRecording: async () => {
          throw new Error('native stop error');
        },
      };

      await recorder.start();
      assert.equal(recorder.isRunning, true);

      const forcedResult = await recorder.stop(true);
      assert.equal(forcedResult, '');
      assert.equal(recorder.isRunning, false);
      assert.equal(await fs.exists(videoPath), false);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  describe('display selection', () => {
    const displays = [
      {id: 'main-port', displayClass: 0, isMain: true},
      {id: 'external-port', displayClass: 1, isMain: false},
    ];

    async function recordWithDisplay(display?: string, available = displays) {
      const tmpRoot = await tempDir.openDir();
      try {
        const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', path.join(tmpRoot, 'v.mp4'), log, {
          display,
        });
        const start = mock.fn(async (_file: string, _opts: {displayId?: string}) => {});
        const getDisplays = mock.fn(async () => available);
        (recorder as any).sim = {startVideoRecording: start, stopVideoRecording: async () => {}, getDisplays};
        await recorder.start();
        await recorder.stop(true);
        return {displayId: start.mock.calls[0].arguments[1].displayId, listed: getDisplays.mock.callCount() > 0};
      } finally {
        await fs.rimraf(tmpRoot);
      }
    }

    it('should not list displays by default', async () => {
      assert.deepEqual(await recordWithDisplay(), {displayId: undefined, listed: false});
    });

    it('should map internal/external onto display ids', async () => {
      assert.equal((await recordWithDisplay('internal')).displayId, 'main-port');
      assert.equal((await recordWithDisplay('external')).displayId, 'external-port');
    });

    it('should fall back to the first display if there is no match', async () => {
      assert.equal((await recordWithDisplay('external', [displays[0]])).displayId, 'main-port');
    });

    it('should pass an explicit display id through', async () => {
      assert.deepEqual(await recordWithDisplay('some-port'), {displayId: 'some-port', listed: false});
    });
  });

  it('should throw and preserve isRunning when non-force stop(false) fails natively', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'non-force-fail.mp4');
    try {
      await fs.writeFile(videoPath, 'video-bytes');
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {},
        stopVideoRecording: async () => {
          throw new Error('native stop error');
        },
      };

      await recorder.start();
      assert.equal(recorder.isRunning, true);

      await assert.rejects(() => recorder.stop(false), /Screen recording has failed to stop: native stop error/);
      assert.equal(recorder.isRunning, true);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should call stop(true) via startRecordingScreen on a previously stopped recorder and ignore cleanup errors', async () => {
    const udid = '00000000-0000-0000-0000-000000000000';
    const tmpRoot = await tempDir.openDir();
    const firstVideoPath = path.join(tmpRoot, 'first.mp4');
    const secondVideoPath = path.join(tmpRoot, 'second.mp4');
    try {
      await fs.writeFile(firstVideoPath, 'first');
      await fs.writeFile(secondVideoPath, 'second');

      const fakeSim = {startVideoRecording: async () => {}, stopVideoRecording: async () => {}};
      mock.method(simulatorApi, 'listSimulators', async () => [
        {
          udid,
          name: 'iPhone 16',
          state: 'Booted',
          platform: 'iOS',
          deviceTypeIdentifier: 'com.apple.CoreSimulator.SimDeviceType.iPhone-16',
          runtimeIdentifier: 'com.apple.CoreSimulator.SimRuntime.iOS-18-0',
        } as any,
      ]);
      mock.method(simulatorApi, 'getSimulator', async () => fakeSim as any);

      const driver = new SafariDriver();
      driver.caps = {'safari:deviceUDID': udid} as any;

      const stoppedRecorder = new ScreenRecorder(udid, firstVideoPath, log);
      await stoppedRecorder.start();
      await stoppedRecorder.stop(false);
      assert.equal(stoppedRecorder.isRunning, false);
      driver._screenRecorder = stoppedRecorder;

      await driver.startRecordingScreen();
      assert.equal(await fs.exists(firstVideoPath), false);
      const firstNewRecorder = driver._screenRecorder;
      assert.ok(firstNewRecorder);
      assert.notEqual(firstNewRecorder, stoppedRecorder);
      assert.equal(firstNewRecorder.isRunning, true);
      await firstNewRecorder.stop(true);

      const failingRecorder = new ScreenRecorder(udid, secondVideoPath, log);
      mock.method(failingRecorder, 'stop', async () => {
        throw new Error('EPERM: cannot unlink stale file');
      });
      driver._screenRecorder = failingRecorder;

      await driver.startRecordingScreen();
      assert.ok(driver._screenRecorder);
      assert.notEqual(driver._screenRecorder, failingRecorder);
      assert.equal(driver._screenRecorder.isRunning, true);
      await driver._screenRecorder.stop(true);
    } finally {
      mock.restoreAll();
      await fs.rimraf(tmpRoot);
    }
  });

  it('should refuse to record if several booted Simulators match and none is pinned', async () => {
    const entry = (udid: string) => ({
      udid,
      name: udid,
      state: 'Booted',
      platform: 'iOS',
      deviceTypeIdentifier: 'com.apple.CoreSimulator.SimDeviceType.iPhone-16',
      runtimeIdentifier: 'com.apple.CoreSimulator.SimRuntime.iOS-18-0',
    });
    mock.method(simulatorApi, 'listSimulators', async () => [entry('A'), entry('B')] as any);
    const getSimulator = mock.method(simulatorApi, 'getSimulator', async () => ({}) as any);
    try {
      const driver = new SafariDriver();
      driver.caps = {'safari:useSimulator': true} as any;
      await assert.rejects(driver.startRecordingScreen(), /which of the 2 matching booted Simulators/);
      assert.equal(getSimulator.mock.callCount(), 0);
    } finally {
      mock.restoreAll();
    }
  });

  it('should keep the running recording if the new target cannot be resolved', async () => {
    mock.method(simulatorApi, 'listSimulators', async () => []);
    try {
      const driver = new SafariDriver();
      driver.caps = {'safari:useSimulator': true} as any;
      const stop = mock.fn(async () => {});
      const recorder = {isRunning: true, stop} as any;
      driver._screenRecorder = recorder;
      await assert.rejects(driver.startRecordingScreen(), /Cannot determine Simulator UDID/);
      assert.equal(stop.mock.callCount(), 0);
      assert.equal(driver._screenRecorder, recorder);
    } finally {
      mock.restoreAll();
    }
  });

  it('should record the Simulator pinned for the session instead of re-resolving it', async () => {
    const list = mock.method(simulatorApi, 'listSimulators', async () => []);
    const getSimulator = mock.method(
      simulatorApi,
      'getSimulator',
      async () =>
        ({
          startVideoRecording: async () => {},
          stopVideoRecording: async () => {},
        }) as any,
    );
    try {
      const driver = new SafariDriver();
      driver.caps = {'safari:useSimulator': true} as any;
      driver._simulatorUdid = 'B';
      await driver.startRecordingScreen();
      assert.equal(list.mock.callCount(), 0);
      assert.equal(getSimulator.mock.calls[0].arguments[0], 'B');
      await driver._screenRecorder?.stop(true);
    } finally {
      mock.restoreAll();
    }
  });

  it('should abort start before invoking native startVideoRecording when stop(true) arrives during getDisplays', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'abort-displays.mp4');
    const displaysDeferred = createDeferred<Array<{id: string; displayClass: number; isMain: boolean}>>();
    const startVideoRecording = mock.fn(async () => {});
    const stopVideoRecording = mock.fn(async () => {});
    try {
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log, {
        display: 'internal',
      });
      (recorder as any).sim = {
        getDisplays: async () => await displaysDeferred.promise,
        startVideoRecording,
        stopVideoRecording,
      };

      const startPromise = recorder.start();
      const stopPromise = recorder.stop(true);
      displaysDeferred.resolve([{id: 'main-port', displayClass: 0, isMain: true}]);

      await assert.rejects(startPromise, /stopped before it finished starting/);
      assert.equal(await stopPromise, '');
      assert.equal(startVideoRecording.mock.callCount(), 0);
      assert.equal(stopVideoRecording.mock.callCount(), 0);
      assert.equal(recorder.isRunning, false);
      assert.equal((recorder as any)._timer, null);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should stop native recording and preserve replacement recorder when stop(true) races with startVideoRecording', async () => {
    const udid = '00000000-0000-0000-0000-000000000000';
    const startEntered = createDeferred<void>();
    const startDeferred = createDeferred<void>();
    const stopCalls: Array<{force?: boolean}> = [];
    let createdVideoPath = '';
    try {
      const fakeSim = {
        startVideoRecording: async (filePath: string) => {
          createdVideoPath = filePath;
          startEntered.resolve();
          await startDeferred.promise;
          await fs.writeFile(filePath, 'partial-bytes');
        },
        stopVideoRecording: async (opts: {force?: boolean}) => {
          stopCalls.push(opts);
        },
      };
      mock.method(simulatorApi, 'getSimulator', async () => fakeSim as any);

      const driver = new SafariDriver();
      driver.caps = {'safari:useSimulator': true} as any;
      driver._simulatorUdid = udid;

      const startPromise = driver.startRecordingScreen();
      await startEntered.promise;

      const firstRecorder = driver._screenRecorder;
      assert.ok(firstRecorder);
      const stopPromise = firstRecorder.stop(true);

      const replacementRecorder = {isRunning: true, stop: async () => ''} as any;
      driver._screenRecorder = replacementRecorder;

      startDeferred.resolve();

      await assert.rejects(startPromise, /stopped before it finished starting/);
      assert.equal(await stopPromise, '');
      assert.deepEqual(stopCalls, [{force: true}]);
      assert.equal(firstRecorder.isRunning, false);
      assert.equal((firstRecorder as any)._timer, null);
      assert.ok(createdVideoPath);
      assert.equal(await fs.exists(createdVideoPath), false);
      assert.equal(driver._screenRecorder, replacementRecorder);
    } finally {
      mock.restoreAll();
      if (createdVideoPath) {
        await fs.rimraf(createdVideoPath);
      }
    }
  });

  it('should fail immediately if start() is called after stop()', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'stopped-before-start.mp4');
    const getDisplays = mock.fn(async () => []);
    const startVideoRecording = mock.fn(async () => {});
    try {
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log, {
        display: 'internal',
      });
      (recorder as any).sim = {getDisplays, startVideoRecording, stopVideoRecording: async () => {}};

      assert.equal(await recorder.stop(true), '');
      await assert.rejects(recorder.start(), /stopped before it finished starting/);
      assert.equal(getDisplays.mock.callCount(), 0);
      assert.equal(startVideoRecording.mock.callCount(), 0);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should remove partial video file if native startVideoRecording throws', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'start-error.mp4');
    try {
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {
          await fs.writeFile(videoPath, 'partial-bytes');
          throw new Error('capture failed');
        },
        stopVideoRecording: async () => {},
      };

      await assert.rejects(recorder.start(), /Failed to start the screen recording: capture failed/);
      assert.equal(recorder.isRunning, false);
      assert.equal(await fs.exists(videoPath), false);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should wait for startVideoRecording and return video path when stop(false) races with start()', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'stop-false-during-start.mp4');
    const startEntered = createDeferred<void>();
    const startDeferred = createDeferred<void>();
    const stopCalls: Array<{force?: boolean}> = [];
    try {
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {
          startEntered.resolve();
          await startDeferred.promise;
          await fs.writeFile(videoPath, 'video-bytes');
        },
        stopVideoRecording: async (opts: {force?: boolean}) => {
          stopCalls.push(opts);
        },
      };

      const startPromise = recorder.start();
      await startEntered.promise;
      const stopPromise = recorder.stop(false);
      startDeferred.resolve();

      await assert.rejects(startPromise, /stopped before it finished starting/);
      assert.equal(await stopPromise, videoPath);
      assert.deepEqual(stopCalls, [{force: false}]);
      assert.equal(recorder.isRunning, false);
      assert.equal((recorder as any)._timer, null);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should deduplicate concurrent non-force stop(false) calls', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'dedupe.mp4');
    const stopDeferred = createDeferred<void>();
    const stopCalls: Array<{force?: boolean}> = [];
    try {
      await fs.writeFile(videoPath, 'video-bytes');
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {},
        stopVideoRecording: async (opts: {force?: boolean}) => {
          stopCalls.push(opts);
          await stopDeferred.promise;
        },
      };

      await recorder.start();
      const firstStop = recorder.stop(false);
      const secondStop = recorder.stop(false);
      stopDeferred.resolve();

      const [firstResult, secondResult] = await Promise.all([firstStop, secondStop]);
      assert.equal(firstResult, videoPath);
      assert.equal(secondResult, videoPath);
      assert.deepEqual(stopCalls, [{force: false}]);
      assert.equal(recorder.isRunning, false);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should discard the file when stop(true) arrives during a succeeding stop(false)', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'force-during-stop.mp4');
    const stopDeferred = createDeferred<void>();
    const stopCalls: Array<{force?: boolean}> = [];
    try {
      await fs.writeFile(videoPath, 'video-bytes');
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {},
        stopVideoRecording: async (opts: {force?: boolean}) => {
          stopCalls.push(opts);
          await stopDeferred.promise;
        },
      };

      await recorder.start();
      const normalStop = recorder.stop(false);
      const forceStop = recorder.stop(true);
      stopDeferred.resolve();

      assert.equal(await normalStop, '');
      assert.equal(await forceStop, '');
      assert.deepEqual(stopCalls, [{force: false}]);
      assert.equal(recorder.isRunning, false);
      assert.equal(await fs.exists(videoPath), false);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should coalesce concurrent stop(true) calls waiting on a failing stop(false)', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'force-after-failed-stop.mp4');
    const stopDeferred = createDeferred<void>();
    const forceStopDeferred = createDeferred<void>();
    const stopCalls: Array<{force?: boolean}> = [];
    try {
      await fs.writeFile(videoPath, 'video-bytes');
      const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log);
      (recorder as any).sim = {
        startVideoRecording: async () => {},
        stopVideoRecording: async (opts: {force?: boolean}) => {
          stopCalls.push(opts);
          if (!opts.force) {
            await stopDeferred.promise;
            throw new Error('native stop error');
          }
          await forceStopDeferred.promise;
        },
      };

      await recorder.start();
      const normalStop = recorder.stop(false);
      const firstForceStop = recorder.stop(true);
      const secondForceStop = recorder.stop(true);
      stopDeferred.reject(new Error('native stop error'));
      forceStopDeferred.resolve();

      await assert.rejects(normalStop, /Screen recording has failed to stop: native stop error/);
      assert.equal(await firstForceStop, '');
      assert.equal(await secondForceStop, '');
      assert.deepEqual(stopCalls, [{force: false}, {force: true}]);
      assert.equal(recorder.isRunning, false);
      assert.equal(await fs.exists(videoPath), false);
    } finally {
      await fs.rimraf(tmpRoot);
    }
  });

  it('should ignore forceRestart: false while a recording is still starting', async () => {
    const udid = '00000000-0000-0000-0000-000000000000';
    const startEntered = createDeferred<void>();
    const startDeferred = createDeferred<void>();
    let startCalls = 0;
    let createdVideoPath = '';
    try {
      const fakeSim = {
        startVideoRecording: async (filePath: string) => {
          startCalls += 1;
          createdVideoPath = filePath;
          startEntered.resolve();
          await startDeferred.promise;
        },
        stopVideoRecording: async () => {},
      };
      mock.method(simulatorApi, 'getSimulator', async () => fakeSim as any);

      const driver = new SafariDriver();
      driver.caps = {'safari:useSimulator': true} as any;
      driver._simulatorUdid = udid;

      const firstStart = driver.startRecordingScreen();
      await startEntered.promise;
      await driver.startRecordingScreen({forceRestart: false});
      startDeferred.resolve();
      await firstStart;

      assert.equal(startCalls, 1);
      await driver._screenRecorder?.stop(true);
    } finally {
      mock.restoreAll();
      if (createdVideoPath) {
        await fs.rimraf(createdVideoPath);
      }
    }
  });

  it('should not clobber a replacement recorder when stopping the previous recorder finishes', async () => {
    const udid = '00000000-0000-0000-0000-000000000000';
    const prevStopEntered = createDeferred<void>();
    const prevStopDeferred = createDeferred<void>();
    const replacementStop = mock.fn(async () => '');
    let createdVideoPath = '';
    try {
      const fakeSim = {
        startVideoRecording: async (filePath: string) => {
          createdVideoPath = filePath;
        },
        stopVideoRecording: async () => {},
      };
      mock.method(simulatorApi, 'getSimulator', async () => fakeSim as any);

      const driver = new SafariDriver();
      driver.caps = {'safari:useSimulator': true} as any;
      driver._simulatorUdid = udid;
      driver._screenRecorder = {
        isRunning: true,
        stop: async () => {
          prevStopEntered.resolve();
          await prevStopDeferred.promise;
          return '';
        },
      } as any;

      const startPromise = driver.startRecordingScreen();
      await prevStopEntered.promise;
      driver._screenRecorder = {isRunning: true, stop: replacementStop} as any;
      prevStopDeferred.resolve();

      await startPromise;
      assert.equal(replacementStop.mock.callCount(), 1);
      assert.ok(driver._screenRecorder);
      assert.equal(driver._screenRecorder.isRunning, true);
      await driver._screenRecorder.stop(true);
    } finally {
      mock.restoreAll();
      if (createdVideoPath) {
        await fs.rimraf(createdVideoPath);
      }
    }
  });

  it('should clamp timeLimit to the maximum 32-bit signed setTimeout delay and unref the timer', async () => {
    const tmpRoot = await tempDir.openDir();
    const videoPath = path.join(tmpRoot, 'clamped-timeout.mp4');
    const recordedDelays: number[] = [];
    let unrefCalls = 0;
    const originalSetTimeout = globalThis.setTimeout;
    mock.method(globalThis, 'setTimeout', ((handler: (...args: any[]) => void, delay?: number, ...args: any[]) => {
      recordedDelays.push(delay ?? 0);
      const timer = originalSetTimeout(handler, delay, ...args);
      const originalUnref = timer.unref?.bind(timer);
      timer.unref = () => {
        unrefCalls += 1;
        return originalUnref?.() ?? timer;
      };
      return timer;
    }) as typeof setTimeout);
    const recorder = new ScreenRecorder('00000000-0000-0000-0000-000000000000', videoPath, log, {
      timeLimit: 3_000_000,
    });
    (recorder as any).sim = {
      startVideoRecording: async () => {},
      stopVideoRecording: async () => {},
    };
    try {
      await recorder.start();
      assert.equal((recorder as any)._timeLimitMs, 2_147_483_647);
      assert.deepEqual(recordedDelays, [2_147_483_647]);
      assert.equal(unrefCalls, 1);
      assert.equal(recorder.isRunning, true);
    } finally {
      await recorder.stop(true);
      mock.restoreAll();
      await fs.rimraf(tmpRoot);
    }
  });
});

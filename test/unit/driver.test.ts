import assert from 'node:assert/strict';
import {afterEach, describe, it, mock} from 'node:test';

import {SafariDriver} from '../../lib/driver.js';
import {SafariDriverServer} from '../../lib/safari.js';
import {simulatorApi} from '../../lib/simulator.js';

function matchesAvoidList(driver: SafariDriver, method: string, route: string): boolean {
  return driver.getProxyAvoidList().some(([m, pattern]) => m === method && pattern.test(route));
}

describe('SafariDriver', () => {
  afterEach(() => mock.restoreAll());

  it('should exist', () => {
    assert.ok(SafariDriver);
  });

  it('should expose default proxy state before session creation', () => {
    const driver = new SafariDriver();

    assert.equal(driver.canProxy(), true);
    assert.equal(driver.proxyActive(), false);
    assert.throws(() => driver.safari, /not initialized/i);
  });

  it('should avoid proxying appium, element lookup, and delete cookie routes', () => {
    const driver = new SafariDriver();

    assert.equal(matchesAvoidList(driver, 'GET', '/session/abc/appium/settings'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/appium/settings'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/element'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/elements'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/element/el1/element'), true);
    assert.equal(matchesAvoidList(driver, 'POST', '/session/abc/element/el1/elements'), true);
    assert.equal(matchesAvoidList(driver, 'DELETE', '/session/abc/cookie'), true);
    assert.equal(matchesAvoidList(driver, 'GET', '/session/abc/title'), false);
  });

  it('should start Safari on the Simulator that received the permissions', async () => {
    const setPermissions = mock.fn(async () => {});
    mock.method(simulatorApi, 'listSimulators', async () => [
      {
        udid: 'AAA',
        name: 'iPhone',
        state: 'Booted',
        platform: 'iOS',
        deviceTypeIdentifier: 'com.apple.CoreSimulator.SimDeviceType.iPhone-15',
        runtimeIdentifier: 'com.apple.CoreSimulator.SimRuntime.iOS-17-4',
      },
    ]);
    mock.method(simulatorApi, 'getSimulator', async () => ({setPermissions}) as any);
    const start = mock.method(SafariDriverServer.prototype, 'start', async () => {});
    mock.method(SafariDriverServer.prototype, 'stop', async () => {});
    mock.getter(SafariDriverServer.prototype, 'proxy', () => ({proxyReqRes: async () => {}}) as any);

    const driver = new SafariDriver();
    await driver.createSession({
      alwaysMatch: {
        platformName: 'ios',
        'appium:automationName': 'safari',
        'appium:permissions': {camera: 'yes'},
        'safari:deviceName': 'iPhone',
      },
      firstMatch: [{}],
    } as any);

    assert.equal(setPermissions.mock.callCount(), 1);
    assert.equal(start.mock.calls[0].arguments[0]?.['safari:deviceUDID'], 'AAA');
    await driver.deleteSession();
  });

  it('should clean up and rethrow when SafariDriverServer.start fails', async () => {
    const startError = new Error('failed to launch safaridriver');
    mock.method(SafariDriverServer.prototype, 'start', async () => {
      throw startError;
    });
    const stop = mock.method(SafariDriverServer.prototype, 'stop', async () => {});

    const driver = new SafariDriver();
    await assert.rejects(
      () =>
        driver.createSession({
          alwaysMatch: {
            platformName: 'mac',
            'appium:automationName': 'safari',
          },
          firstMatch: [{}],
        } as any),
      startError,
    );

    assert.equal(stop.mock.callCount(), 1);
    assert.equal(driver.proxyActive(), false);
    assert.equal(driver._simulatorUdid, null);
    assert.throws(() => driver.safari, /not initialized/i);
  });

  it('should continue teardown when stopping the screen recorder fails', async () => {
    const stopRecorder = mock.fn(async () => {
      throw new Error('recorder stop failed');
    });
    const stopServer = mock.fn(async () => {});

    const driver = new SafariDriver();
    driver._screenRecorder = {stop: stopRecorder} as any;
    driver._simulatorUdid = 'SIM-1';
    (driver as any)._safari = {stop: stopServer};
    (driver as any).isProxyActive = true;

    await driver.deleteSession();

    assert.equal(stopRecorder.mock.callCount(), 1);
    assert.deepEqual(stopRecorder.mock.calls[0].arguments, [true]);
    assert.equal(stopServer.mock.callCount(), 1);
    assert.equal(driver._screenRecorder, null);
    assert.equal(driver._simulatorUdid, null);
    assert.equal(driver.proxyActive(), false);
    assert.throws(() => driver.safari, /not initialized/i);
  });

  it('should allow deleteSession when no session has been created', async () => {
    const driver = new SafariDriver();
    await driver.deleteSession();
    assert.equal(driver.proxyActive(), false);
  });
});

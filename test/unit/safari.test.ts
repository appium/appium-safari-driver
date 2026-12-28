import assert from 'node:assert/strict';
import {afterEach, describe, it, mock} from 'node:test';

import {WebDriverProxy} from 'appium/driver.js';
import {fs, logger} from 'appium/support.js';
import {SubProcess} from 'teen_process';

import {SafariDriverServer} from '../../lib/safari.js';

describe('SafariDriverServer', () => {
  afterEach(() => mock.restoreAll());

  it('detaches its process exit listener on stop so repeated sessions do not leak listeners', async () => {
    const startedProcs: SubProcess[] = [];
    mock.method(fs, 'which', async () => '/usr/bin/safaridriver');
    mock.method(SubProcess.prototype, 'start', async function (this: SubProcess) {
      startedProcs.push(this);
    });
    mock.getter(SubProcess.prototype, 'isRunning', () => true);
    mock.method(WebDriverProxy.prototype, 'command', async () => ({}));

    const log = logger.getLogger('SafariServerTest');
    const server1 = new SafariDriverServer(log);
    await server1.start({});
    const [proc] = startedProcs;
    assert.ok(proc);
    const countWhileActive = proc.listenerCount('exit');
    await server1.stop();
    assert.equal(proc.listenerCount('exit'), countWhileActive - 1);

    const server2 = new SafariDriverServer(log);
    await server2.start({});
    assert.equal(proc.listenerCount('exit'), countWhileActive);
    await server2.stop();
    assert.equal(proc.listenerCount('exit'), countWhileActive - 1);
  });
});

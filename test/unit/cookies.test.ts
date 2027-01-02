import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {SafariDriver} from '../../lib/driver.js';

function createDriverWithStubbedCommand(impl: (...args: any[]) => Promise<any>) {
  const driver = new SafariDriver();
  const command = mock.fn(impl);
  (driver as any)._safari = {
    proxy: {command},
  };
  return {driver, command};
}

describe('deleteCookies', () => {
  it('should send DELETE /cookie to the safari proxy and return the result', async () => {
    const {driver, command} = createDriverWithStubbedCommand(async () => null);

    const result = await driver.deleteCookies();

    assert.equal(result, null);
    assert.equal(command.mock.callCount(), 1);
    assert.deepEqual(command.mock.calls[0].arguments, ['/cookie', 'DELETE']);
  });

  it('should propagate proxy command errors', async () => {
    const proxyError = new Error('cookie deletion failed');
    const {driver} = createDriverWithStubbedCommand(async () => {
      throw proxyError;
    });

    await assert.rejects(() => driver.deleteCookies(), proxyError);
  });

  it('should throw if safari server is not initialized', async () => {
    const driver = new SafariDriver();

    await assert.rejects(() => driver.deleteCookies(), /not initialized/i);
  });
});

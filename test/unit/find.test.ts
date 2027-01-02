import assert from 'node:assert/strict';
import {describe, it, mock} from 'node:test';

import {util} from 'appium/support.js';

import {SafariDriver} from '../../lib/driver.js';

function createDriverWithStubbedCommand(impl: (...args: any[]) => Promise<any>) {
  const driver = new SafariDriver();
  const command = mock.fn(impl);
  (driver as any)._safari = {
    proxy: {command},
  };
  return {driver, command};
}

describe('findElOrEls', () => {
  it('should post to /element for a single element lookup', async () => {
    const expected = {[util.W3C_WEB_ELEMENT_IDENTIFIER]: 'el-1'};
    const {driver, command} = createDriverWithStubbedCommand(async () => expected);

    const result = await driver.findElOrEls('css selector', '.btn', false);

    assert.deepEqual(result, expected);
    assert.equal(command.mock.callCount(), 1);
    assert.deepEqual(command.mock.calls[0].arguments, ['/element', 'POST', {using: 'css selector', value: '.btn'}]);
  });

  it('should post to /elements for a multiple element lookup', async () => {
    const expected = [{[util.W3C_WEB_ELEMENT_IDENTIFIER]: 'el-1'}, {[util.W3C_WEB_ELEMENT_IDENTIFIER]: 'el-2'}];
    const {driver, command} = createDriverWithStubbedCommand(async () => expected);

    const result = await driver.findElOrEls('xpath', '//a', true);

    assert.deepEqual(result, expected);
    assert.equal(command.mock.callCount(), 1);
    assert.deepEqual(command.mock.calls[0].arguments, ['/elements', 'POST', {using: 'xpath', value: '//a'}]);
  });

  it('should scope single lookup under a string context element id', async () => {
    const {driver, command} = createDriverWithStubbedCommand(async () => ({
      [util.W3C_WEB_ELEMENT_IDENTIFIER]: 'child-1',
    }));

    await driver.findElOrEls('css selector', 'span', false, 'ctx-id');

    assert.equal(command.mock.callCount(), 1);
    assert.deepEqual(command.mock.calls[0].arguments, [
      '/element/ctx-id/element',
      'POST',
      {using: 'css selector', value: 'span'},
    ]);
  });

  it('should unwrap a W3C element object when passed as context for multiple lookup', async () => {
    const {driver, command} = createDriverWithStubbedCommand(async () => []);
    const contextElement = {[util.W3C_WEB_ELEMENT_IDENTIFIER]: 'ctx-obj'};

    await driver.findElOrEls('css selector', 'li', true, contextElement as any);

    assert.equal(command.mock.callCount(), 1);
    assert.deepEqual(command.mock.calls[0].arguments, [
      '/element/ctx-obj/elements',
      'POST',
      {using: 'css selector', value: 'li'},
    ]);
  });

  it('should propagate proxy errors', async () => {
    const proxyError = new Error('proxy failure');
    const {driver} = createDriverWithStubbedCommand(async () => {
      throw proxyError;
    });

    await assert.rejects(() => driver.findElOrEls('css selector', '.missing', false), proxyError);
  });

  it('should throw if safari server is not initialized', async () => {
    const driver = new SafariDriver();

    await assert.rejects(() => driver.findElOrEls('css selector', '.btn', false), /not initialized/i);
  });
});

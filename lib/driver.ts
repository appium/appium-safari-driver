import type {
  MethodMap,
  RouteMatcher,
  DefaultCreateSessionResult,
  InitialOpts,
  StringRecord,
  ExternalDriver,
  W3CDriverCaps,
} from '@appium/types';
import {BaseDriver} from 'appium/driver.js';

import {deleteCookies} from './commands/cookies.js';
import {findElOrEls} from './commands/find.js';
import {startRecordingScreen, stopRecordingScreen, type ScreenRecorder} from './commands/record-screen.js';
import {desiredCapConstraints, type SafariConstraints} from './desired-caps.js';
import {newMethodMap} from './method-map.js';
import {applyPermissions} from './permissions.js';
import {SafariDriverServer} from './safari.js';
import {formatCapsForServer} from './utils.js';

const NO_PROXY: RouteMatcher[] = [
  ['GET', new RegExp('^/session/[^/]+/appium')],
  ['POST', new RegExp('^/session/[^/]+/appium')],
  ['POST', new RegExp('^/session/[^/]+/element/[^/]+/elements?$')],
  ['POST', new RegExp('^/session/[^/]+/elements?$')],

  ['DELETE', new RegExp('^/session/[^/]+/cookie$')],
];

type W3CSafariDriverCaps = W3CDriverCaps<SafariConstraints>;

export class SafariDriver
  extends BaseDriver<SafariConstraints, StringRecord>
  implements ExternalDriver<SafariConstraints, string, StringRecord>
{
  // Compile-time check that every route maps to a command of this class
  static newMethodMap = newMethodMap satisfies MethodMap<SafariDriver>;

  proxyReqRes: ((...args: any[]) => any) | null = null;
  _screenRecorder: ScreenRecorder | null = null;
  /** UDID of the Simulator chosen for the session, if the driver had to pick one */
  _simulatorUdid: string | null = null;

  private isProxyActive = false;
  private _safari: SafariDriverServer | null = null;

  constructor(opts: InitialOpts = {} as InitialOpts) {
    super(opts);
    this.desiredCapConstraints = desiredCapConstraints;
    this.locatorStrategies = [
      'xpath',
      'tag name',
      'link text',
      'partial link text',
      'css selector',
      // Let these two reach Safari Driver and fail there with a proper error message
      'id',
      'name',
    ];
    this.resetState();
  }

  get safari(): SafariDriverServer {
    if (!this._safari) {
      throw new Error('Safari driver server is not initialized');
    }
    return this._safari;
  }

  override proxyActive(): boolean {
    return this.isProxyActive;
  }

  override getProxyAvoidList(): RouteMatcher[] {
    return NO_PROXY;
  }

  override canProxy(): boolean {
    return true;
  }

  override async createSession(
    w3cCapabilities: W3CSafariDriverCaps,
  ): Promise<DefaultCreateSessionResult<SafariConstraints>> {
    const [sessionId, caps] = await super.createSession(w3cCapabilities);
    this._safari = new SafariDriverServer(this.log);
    try {
      const serverCaps = formatCapsForServer(caps);
      // Make sure Safari starts on the very Simulator that received the permissions
      const udid = await applyPermissions(caps, this.log);
      if (udid) {
        this._simulatorUdid = udid;
        serverCaps['safari:deviceUDID'] = udid;
      }
      await this.safari.start(serverCaps, {
        reqBasePath: this.basePath,
      });
    } catch (e) {
      await this.deleteSession();
      throw e;
    }
    this.proxyReqRes = this.safari.proxy.proxyReqRes.bind(this.safari.proxy);
    this.isProxyActive = true;
    return [sessionId, caps];
  }

  override async deleteSession(): Promise<void> {
    this.log.info('Ending Safari session');
    try {
      await this._screenRecorder?.stop(true);
    } catch (e: any) {
      // Best-effort: teardown must proceed even if the native recorder failed to stop.
      this.log.warn(`Failed to stop the active screen recording: ${e.message}`);
    }
    await this._safari?.stop();
    this.resetState();

    await super.deleteSession();
  }

  private resetState(): void {
    this._safari = null;
    this.proxyReqRes = null;
    this.isProxyActive = false;
    this._screenRecorder = null;
    this._simulatorUdid = null;
  }
}

Object.assign(SafariDriver.prototype, {
  deleteCookies,
  findElOrEls,
  startRecordingScreen,
  stopRecordingScreen,
});

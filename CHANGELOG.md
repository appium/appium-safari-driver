## [6.1.2](https://github.com/appium/appium-safari-driver/compare/v6.1.1...v6.1.2) (2026-12-15)

### Miscellaneous Chores

* declare the install script policy of the dependencies ([#218](https://github.com/appium/appium-safari-driver/issues/218)) ([9d78d0c](https://github.com/appium/appium-safari-driver/commit/9d78d0c29242da0a4cc4948e17af504cd9ba78ea))

## [6.1.1](https://github.com/appium/appium-safari-driver/compare/v6.1.0...v6.1.1) (2026-12-12)

### Miscellaneous Chores

* add an architecture model and baseline checked by archward ([#217](https://github.com/appium/appium-safari-driver/issues/217)) ([7f07749](https://github.com/appium/appium-safari-driver/commit/7f07749951a000185561fd882356ce21a4d7d5ad))

## [6.1.0](https://github.com/appium/appium-safari-driver/compare/v6.0.6...v6.1.0) (2026-11-27)

### Features

* add permissions capability for iOS simulators ([#215](https://github.com/appium/appium-safari-driver/issues/215)) ([940b45b](https://github.com/appium/appium-safari-driver/commit/940b45bec85ee0e41be544a7be29855e6dd1e163))

## [6.0.6](https://github.com/appium/appium-safari-driver/compare/v6.0.5...v6.0.6) (2026-11-27)

### Miscellaneous Chores

* bump @appium/types to v3 ([#216](https://github.com/appium/appium-safari-driver/issues/216)) ([192cc6f](https://github.com/appium/appium-safari-driver/commit/192cc6ff7a422abe8e19b4cfa5c8f58eaaf97cb1))

## [6.0.5](https://github.com/appium/appium-safari-driver/compare/v6.0.4...v6.0.5) (2026-11-22)

### Miscellaneous Chores

* **deps:** bump asyncbox from 6.6.1 to 7.0.0 ([#209](https://github.com/appium/appium-safari-driver/issues/209)) ([358aca1](https://github.com/appium/appium-safari-driver/commit/358aca194cf106cc3cab6f671456f2f95b7f1472))

## [6.0.4](https://github.com/appium/appium-safari-driver/compare/v6.0.3...v6.0.4) (2026-11-18)

### Miscellaneous Chores

* **deps:** bump @appium/coresim from 1.15.1 to 2.0.4 ([#212](https://github.com/appium/appium-safari-driver/issues/212)) ([8beba3c](https://github.com/appium/appium-safari-driver/commit/8beba3c502d2908b2f7cb60ab186a8586f41d8b0))

## [6.0.3](https://github.com/appium/appium-safari-driver/compare/v6.0.2...v6.0.3) (2026-11-16)

### Miscellaneous Chores

* **deps:** bump teen_process from 4.2.2 to 5.0.0 ([#208](https://github.com/appium/appium-safari-driver/issues/208)) ([b357753](https://github.com/appium/appium-safari-driver/commit/b3577536e899cf134d52334a592a3778d677442d))

## [6.0.2](https://github.com/appium/appium-safari-driver/compare/v6.0.1...v6.0.2) (2026-11-16)

### Bug Fixes

* clean up recorded video file on force stop after recording has ended ([#199](https://github.com/appium/appium-safari-driver/issues/199)) ([d73778f](https://github.com/appium/appium-safari-driver/commit/d73778fc697ca889ec29d74b34c80bceb5628421))

### Code Refactoring

* use port helpers from appium/support instead of portscanner ([#207](https://github.com/appium/appium-safari-driver/issues/207)) ([dc23153](https://github.com/appium/appium-safari-driver/commit/dc231535a2f4ea413f908bcb40273cfa091f21fa))

## [6.0.1](https://github.com/appium/appium-safari-driver/compare/v6.0.0...v6.0.1) (2026-11-13)

### Miscellaneous Chores

* **deps:** bump appium to 4.0.0-beta.8 ([#206](https://github.com/appium/appium-safari-driver/issues/206)) ([d1de6e7](https://github.com/appium/appium-safari-driver/commit/d1de6e7501375e7132d683aed70e833c24e30e2b))

## [6.0.0](https://github.com/appium/appium-safari-driver/compare/v5.0.11...v6.0.0) (2026-11-09)

### ⚠ BREAKING CHANGES

* Requires Appium ^4.0.0-beta.6 (peer dependency). No longer compatible with Appium 3.
* Drops Node 20. The minimum is now ^22.22.2 || ^24.15.0 || >=26.0.0, matching Appium 4's engine range.
* Driver API: createSession takes a single w3cCapabilities argument, following the Appium 4 base driver. This only matters to anyone subclassing the driver.
* Default exports removed: the package no longer has a default export. Use the named export instead: import {SafariDriver} from 'appium-safari-driver'.
* Command methods live on the prototype: deleteCookies, findElOrEls, startRecordingScreen and stopRecordingScreen are attached to SafariDriver.prototype (with declare module typings) rather than being instance fields, so subclasses can call super for them.

### Features

* add Appium 4 support ([#204](https://github.com/appium/appium-safari-driver/issues/204)) ([bff1052](https://github.com/appium/appium-safari-driver/commit/bff1052803c0f1bb0903f9830d43260c8f4fcd6e))

### Code Refactoring

* use ConditionUnmetError instead of message matching ([#203](https://github.com/appium/appium-safari-driver/issues/203)) ([3206a56](https://github.com/appium/appium-safari-driver/commit/3206a569c00841887159eddf3c3dfcce1f1a4712))

## [5.0.11](https://github.com/appium/appium-safari-driver/compare/v5.0.10...v5.0.11) (2026-11-03)

### Bug Fixes

* add missing capability constraints and document iOS simulator permission handling ([#198](https://github.com/appium/appium-safari-driver/issues/198)) ([4a68aa2](https://github.com/appium/appium-safari-driver/commit/4a68aa2b064f6987dca1a71b4913524f39dd49d6))

## [5.0.10](https://github.com/appium/appium-safari-driver/compare/v5.0.9...v5.0.10) (2026-09-24)

### Miscellaneous Chores

* replace node-simctl with @appium/coresim ([#192](https://github.com/appium/appium-safari-driver/issues/192)) ([97d8d01](https://github.com/appium/appium-safari-driver/commit/97d8d01b5d087c3ba94a27aae98d050b4abc04c4))

## [5.0.9](https://github.com/appium/appium-safari-driver/compare/v5.0.8...v5.0.9) (2026-09-10)

### Miscellaneous Chores

* **ci:** publish via bundled dependencies instead of npm-shrinkwrap ([#191](https://github.com/appium/appium-safari-driver/issues/191)) ([21bdf60](https://github.com/appium/appium-safari-driver/commit/21bdf60321da9afb1f25122c41eef0e74bf09a2f))

## [5.0.8](https://github.com/appium/appium-safari-driver/compare/v5.0.7...v5.0.8) (2026-08-30)

### Miscellaneous Chores

* **deps-dev:** bump @appium/docutils from 2.5.2 to 3.0.0 ([#190](https://github.com/appium/appium-safari-driver/issues/190)) ([4301747](https://github.com/appium/appium-safari-driver/commit/430174773b2999bd1e9b55ec10dd47f94ad26eb8))

## [5.0.7](https://github.com/appium/appium-safari-driver/compare/v5.0.6...v5.0.7) (2026-08-06)

### Miscellaneous Chores

* rename JWProxy to WebDriverProxy ([#188](https://github.com/appium/appium-safari-driver/issues/188)) ([6fce14a](https://github.com/appium/appium-safari-driver/commit/6fce14a674bb7efee04a5a5938692026b68c330a))

## [5.0.6](https://github.com/appium/appium-safari-driver/compare/v5.0.5...v5.0.6) (2026-07-27)

### Miscellaneous Chores

* Integrate oxc and release configs ([#187](https://github.com/appium/appium-safari-driver/issues/187)) ([dc4697f](https://github.com/appium/appium-safari-driver/commit/dc4697f7a189221b923d1015e6dd54f6e3507123))

## [5.0.5](https://github.com/appium/appium-safari-driver/compare/v5.0.4...v5.0.5) (2026-07-27)

### Miscellaneous Chores

* **deps:** bump actions/setup-node from 6 to 7 ([#182](https://github.com/appium/appium-safari-driver/issues/182)) ([2dbb41c](https://github.com/appium/appium-safari-driver/commit/2dbb41c34205fd23b63e1436f8d891e3defb2515))
* **deps:** bump node-simctl from 8.2.9 to 9.1.0 ([#185](https://github.com/appium/appium-safari-driver/issues/185)) ([f62427c](https://github.com/appium/appium-safari-driver/commit/f62427ca2821e7eb606a5c07a5a98df1b1371e00))

## [5.0.4](https://github.com/appium/appium-safari-driver/compare/v5.0.3...v5.0.4) (2026-07-01)

### Miscellaneous Chores

* downgrade conventional-changelog-conventionalcommits to v9 ([#177](https://github.com/appium/appium-safari-driver/issues/177)) ([336c322](https://github.com/appium/appium-safari-driver/commit/336c322b7af7ea3978914c38ffd4549579a99439))

## [5.0.3](https://github.com/appium/appium-safari-driver/compare/v5.0.2...v5.0.3) (2026-06-29)

## [5.0.2](https://github.com/appium/appium-safari-driver/compare/v5.0.1...v5.0.2) (2026-06-19)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 25.9.4 to 26.0.0 ([#171](https://github.com/appium/appium-safari-driver/issues/171)) ([74f706e](https://github.com/appium/appium-safari-driver/commit/74f706e993d3db653ac0eed6472941b0c05e5292))
* **deps:** bump actions/checkout from 6 to 7 ([#172](https://github.com/appium/appium-safari-driver/issues/172)) ([a146ab1](https://github.com/appium/appium-safari-driver/commit/a146ab1bf2c6f94e8794a035c7f2ac6db4f86eed))

## [5.0.1](https://github.com/appium/appium-safari-driver/compare/v5.0.0...v5.0.1) (2026-06-14)

### Bug Fixes

* ESM package manifest ([#170](https://github.com/appium/appium-safari-driver/issues/170)) ([cbbd4db](https://github.com/appium/appium-safari-driver/commit/cbbd4db9724f6b57dfd6c5edd68dd2a2c9fa3911))

## [5.0.0](https://github.com/appium/appium-safari-driver/compare/v4.1.16...v5.0.0) (2026-06-12)

### ⚠ BREAKING CHANGES

* Migrate the package to native ESM ("type": "module", exports map, NodeNext TypeScript output, .js import extensions, appium/driver.js / appium/support.js subpath imports). Consumers using require() against deep/internal paths will need to switch to ESM import or use the published exports entry point.

### Features

* Migrate package to ESM ([#169](https://github.com/appium/appium-safari-driver/issues/169)) ([b25795e](https://github.com/appium/appium-safari-driver/commit/b25795ef415d086cdfc25e38a0a6dad9e370b2ad))

## [4.1.16](https://github.com/appium/appium-safari-driver/compare/v4.1.15...v4.1.16) (2026-05-11)

### Miscellaneous Chores

* Enable strict TS mode ([#168](https://github.com/appium/appium-safari-driver/issues/168)) ([61e1db1](https://github.com/appium/appium-safari-driver/commit/61e1db13d310e70339b5167f3197c6eb2991d88b))

## [4.1.15](https://github.com/appium/appium-safari-driver/compare/v4.1.14...v4.1.15) (2026-05-04)

### Miscellaneous Chores

* Ditch unused bluebird imports ([#167](https://github.com/appium/appium-safari-driver/issues/167)) ([f2de354](https://github.com/appium/appium-safari-driver/commit/f2de354fa120fde0163050ff0f50d708ec85bf6f))

## [4.1.14](https://github.com/appium/appium-safari-driver/compare/v4.1.13...v4.1.14) (2026-05-01)

### Miscellaneous Chores

* remove lodash ([#166](https://github.com/appium/appium-safari-driver/issues/166)) ([aca1cf6](https://github.com/appium/appium-safari-driver/commit/aca1cf6bf3dd921d561d4baf61e5a73e4be339fe))

## [4.1.13](https://github.com/appium/appium-safari-driver/compare/v4.1.12...v4.1.13) (2026-05-01)

### Bug Fixes

* lint ([#165](https://github.com/appium/appium-safari-driver/issues/165)) ([1c062e8](https://github.com/appium/appium-safari-driver/commit/1c062e8460697db4daa38bb8d1303b1e711c424e))

## [4.1.12](https://github.com/appium/appium-safari-driver/compare/v4.1.11...v4.1.12) (2026-04-17)

### Bug Fixes

* Add missing shrinkwrap ([2d86a90](https://github.com/appium/appium-safari-driver/commit/2d86a90dfdf39d6ab9c90028d3f096c521206457))

## [4.1.11](https://github.com/appium/appium-safari-driver/compare/v4.1.10...v4.1.11) (2026-04-10)

### Miscellaneous Chores

* **deps-dev:** bump typescript from 5.9.3 to 6.0.2 ([#164](https://github.com/appium/appium-safari-driver/issues/164)) ([09500b8](https://github.com/appium/appium-safari-driver/commit/09500b8882abd867df001cc586491b6b9afdb90d))

## [4.1.10](https://github.com/appium/appium-safari-driver/compare/v4.1.9...v4.1.10) (2026-04-07)

### Miscellaneous Chores

* **deps-dev:** bump @appium/eslint-config-appium-ts ([#163](https://github.com/appium/appium-safari-driver/issues/163)) ([a00db7c](https://github.com/appium/appium-safari-driver/commit/a00db7cf9c86e132e828724cd55e752a74415fdf))

## [4.1.9](https://github.com/appium/appium-safari-driver/compare/v4.1.8...v4.1.9) (2026-02-16)

### Bug Fixes

* format ([#162](https://github.com/appium/appium-safari-driver/issues/162)) ([0b49181](https://github.com/appium/appium-safari-driver/commit/0b491817bfe0d16c19498f1a4745ffa7887a0894))

## [4.1.8](https://github.com/appium/appium-safari-driver/compare/v4.1.7...v4.1.8) (2026-01-31)

### Miscellaneous Chores

* **deps:** bump asyncbox from 4.1.1 to 6.1.0 ([#161](https://github.com/appium/appium-safari-driver/issues/161)) ([7b71d91](https://github.com/appium/appium-safari-driver/commit/7b71d914fda9f6eb8f59962ee5ad019e543f8d6c))

## [4.1.7](https://github.com/appium/appium-safari-driver/compare/v4.1.6...v4.1.7) (2026-01-23)

### Miscellaneous Chores

* Update published dist payload ([#158](https://github.com/appium/appium-safari-driver/issues/158)) ([34c22a0](https://github.com/appium/appium-safari-driver/commit/34c22a048b4f33c266d7a74b379eab84fac351b7))

## [4.1.6](https://github.com/appium/appium-safari-driver/compare/v4.1.5...v4.1.6) (2025-12-22)

### Miscellaneous Chores

* bump teen_process ([#155](https://github.com/appium/appium-safari-driver/issues/155)) ([4321da2](https://github.com/appium/appium-safari-driver/commit/4321da20edb63ad82175c82f2dd8ab24b1e1e95c))

## [4.1.5](https://github.com/appium/appium-safari-driver/compare/v4.1.4...v4.1.5) (2025-12-18)

### Miscellaneous Chores

* **deps:** bump asyncbox from 3.0.0 to 4.0.1 ([#154](https://github.com/appium/appium-safari-driver/issues/154)) ([ec4f4cd](https://github.com/appium/appium-safari-driver/commit/ec4f4cd16590e1a76cf4f48e2417de566d5e9cd1))

## [4.1.4](https://github.com/appium/appium-safari-driver/compare/v4.1.3...v4.1.4) (2025-12-12)

### Miscellaneous Chores

* **deps:** remove source-map-support ([#153](https://github.com/appium/appium-safari-driver/issues/153)) ([0105b59](https://github.com/appium/appium-safari-driver/commit/0105b59852e84e67116dc502200d39ddecf736f4))

## [4.1.3](https://github.com/appium/appium-safari-driver/compare/v4.1.2...v4.1.3) (2025-12-11)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 24.10.3 to 25.0.0 ([#152](https://github.com/appium/appium-safari-driver/issues/152)) ([102a2d5](https://github.com/appium/appium-safari-driver/commit/102a2d5a648a7f0b46c94a54c2ca00f12d553555))

## [4.1.2](https://github.com/appium/appium-safari-driver/compare/v4.1.1...v4.1.2) (2025-12-02)

### Miscellaneous Chores

* **deps:** bump actions/checkout from 2 to 6 ([#151](https://github.com/appium/appium-safari-driver/issues/151)) ([5b71f38](https://github.com/appium/appium-safari-driver/commit/5b71f38d3ab32f72c247ac8d57bfffadf6271f82))

## [4.1.1](https://github.com/appium/appium-safari-driver/compare/v4.1.0...v4.1.1) (2025-12-02)

### Miscellaneous Chores

* **deps:** bump actions/setup-node from 3 to 6 ([#150](https://github.com/appium/appium-safari-driver/issues/150)) ([6a6cffe](https://github.com/appium/appium-safari-driver/commit/6a6cffe5e0b622415329681176e3515d28cee933))

## [4.1.0](https://github.com/appium/appium-safari-driver/compare/v4.0.2...v4.1.0) (2025-11-25)

### Features

* Migrate driver sources to typescript ([#148](https://github.com/appium/appium-safari-driver/issues/148)) ([c851874](https://github.com/appium/appium-safari-driver/commit/c8518746317289f5db9b27c30639a8b8b42778ae))

## [4.0.2](https://github.com/appium/appium-safari-driver/compare/v4.0.1...v4.0.2) (2025-11-15)

### Miscellaneous Chores

* publish via trusted publisher ([#146](https://github.com/appium/appium-safari-driver/issues/146)) ([385a2ad](https://github.com/appium/appium-safari-driver/commit/385a2ad42d9fbd05b9427145b787da0f95c550a6))

## [4.0.1](https://github.com/appium/appium-safari-driver/compare/v4.0.0...v4.0.1) (2025-08-23)

### Miscellaneous Chores

* **deps-dev:** bump chai from 5.3.2 to 6.0.0 ([#142](https://github.com/appium/appium-safari-driver/issues/142)) ([b725271](https://github.com/appium/appium-safari-driver/commit/b725271d095320bbbdf4c5c37548a97584897feb))

## [4.0.0](https://github.com/appium/appium-safari-driver/compare/v3.5.26...v4.0.0) (2025-08-17)

### ⚠ BREAKING CHANGES

* Required Node.js version has been bumped to ^20.19.0 || ^22.12.0 || >=24.0.0
* Required npm version has been bumped to >=10
* Required Appium server version has been bumped to >=3.0.0-rc.2

### Features

* Update server compatibility ([#140](https://github.com/appium/appium-safari-driver/issues/140)) ([5637c9c](https://github.com/appium/appium-safari-driver/commit/5637c9cc3e340ba35b850c5f3e5e8b9652a3874f))

## [3.5.26](https://github.com/appium/appium-safari-driver/compare/v3.5.25...v3.5.26) (2025-08-17)

### Miscellaneous Chores

* drop rimraf deps from dev deps as no references ([#141](https://github.com/appium/appium-safari-driver/issues/141)) ([9e14555](https://github.com/appium/appium-safari-driver/commit/9e145553a84b7f79d4eb7b6b0909a1003b70fb32))

## [3.5.25](https://github.com/appium/appium-safari-driver/compare/v3.5.24...v3.5.25) (2025-06-10)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 22.15.31 to 24.0.0 ([#139](https://github.com/appium/appium-safari-driver/issues/139)) ([b8ac540](https://github.com/appium/appium-safari-driver/commit/b8ac540605d4b7d3070f700691483c870d4eebeb))

## [3.5.24](https://github.com/appium/appium-safari-driver/compare/v3.5.23...v3.5.24) (2025-05-21)

### Miscellaneous Chores

* **deps-dev:** bump conventional-changelog-conventionalcommits ([#138](https://github.com/appium/appium-safari-driver/issues/138)) ([9882d8e](https://github.com/appium/appium-safari-driver/commit/9882d8e9c0e6ae785cd048aecc2b2a9c858df773))

## [3.5.23](https://github.com/appium/appium-safari-driver/compare/v3.5.22...v3.5.23) (2025-02-21)

### Bug Fixes

* Accept reqBasePath proxy option ([#137](https://github.com/appium/appium-safari-driver/issues/137)) ([a0357bb](https://github.com/appium/appium-safari-driver/commit/a0357bb066b3bbc520f21f979a1f9d6c2efc54db))

## [3.5.22](https://github.com/appium/appium-safari-driver/compare/v3.5.21...v3.5.22) (2025-02-02)

### Miscellaneous Chores

* Improve typing ([#135](https://github.com/appium/appium-safari-driver/issues/135)) ([f63a347](https://github.com/appium/appium-safari-driver/commit/f63a3474efd70c200423058b7323e26626e7b27d))

## [3.5.21](https://github.com/appium/appium-safari-driver/compare/v3.5.20...v3.5.21) (2025-01-28)

### Miscellaneous Chores

* **deps-dev:** bump mocha from 10.8.2 to 11.1.0 ([#134](https://github.com/appium/appium-safari-driver/issues/134)) ([030f297](https://github.com/appium/appium-safari-driver/commit/030f297e43226667a86d53d378441f48b7c161cd))

## [3.5.20](https://github.com/appium/appium-safari-driver/compare/v3.5.19...v3.5.20) (2025-01-03)

### Miscellaneous Chores

* use "@appium/eslint-config-appium-ts": "^1.0.0" ([#132](https://github.com/appium/appium-safari-driver/issues/132)) ([3db90ab](https://github.com/appium/appium-safari-driver/commit/3db90ab5137192155cd9ac463bd16bfd4e6d1c98))

## [3.5.19](https://github.com/appium/appium-safari-driver/compare/v3.5.18...v3.5.19) (2024-12-13)

### Miscellaneous Chores

* Replace occurrences of the deprecated errorAndThrow API ([#131](https://github.com/appium/appium-safari-driver/issues/131)) ([684fc87](https://github.com/appium/appium-safari-driver/commit/684fc87eb7ac8971950cd25f9392cbb9cb53be9b))

## [3.5.18](https://github.com/appium/appium-safari-driver/compare/v3.5.17...v3.5.18) (2024-08-21)

### Miscellaneous Chores

* **deps-dev:** bump webdriverio from 8.40.3 to 9.0.5 ([#129](https://github.com/appium/appium-safari-driver/issues/129)) ([684e23d](https://github.com/appium/appium-safari-driver/commit/684e23dccdc10af69167ca1754e7373f07206922))

## [3.5.17](https://github.com/appium/appium-safari-driver/compare/v3.5.16...v3.5.17) (2024-07-29)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 20.14.13 to 22.0.0 ([#126](https://github.com/appium/appium-safari-driver/issues/126)) ([1d60a46](https://github.com/appium/appium-safari-driver/commit/1d60a46f4f9c7c35afb2cad5b86f06dab7ef0584))

## [3.5.16](https://github.com/appium/appium-safari-driver/compare/v3.5.15...v3.5.16) (2024-06-23)

### Miscellaneous Chores

* Bump chai and chai-as-promised ([#123](https://github.com/appium/appium-safari-driver/issues/123)) ([da4d9de](https://github.com/appium/appium-safari-driver/commit/da4d9defe178ce98da612bf8c22b8e578b564013))

## [3.5.15](https://github.com/appium/appium-safari-driver/compare/v3.5.14...v3.5.15) (2024-06-04)

### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 23.1.1 to 24.0.0 and conventional-changelog-conventionalcommits to 8.0.0 ([#121](https://github.com/appium/appium-safari-driver/issues/121)) ([3eea6cb](https://github.com/appium/appium-safari-driver/commit/3eea6cbc24aa884538bb81e045cd28e938ff2d19))

## [3.5.14](https://github.com/appium/appium-safari-driver/compare/v3.5.13...v3.5.14) (2024-05-16)


### Miscellaneous Chores

* **deps-dev:** bump sinon from 17.0.2 to 18.0.0 ([#120](https://github.com/appium/appium-safari-driver/issues/120)) ([ffb7415](https://github.com/appium/appium-safari-driver/commit/ffb7415a7a8a39168d724066f2b73ce4a2e31e6d))

## [3.5.13](https://github.com/appium/appium-safari-driver/compare/v3.5.12...v3.5.13) (2024-05-16)


### Miscellaneous Chores

* Update dev dependencies ([c13cc34](https://github.com/appium/appium-safari-driver/commit/c13cc347559b463931ab3e0829a86bc5a9d62b6e))

## [3.5.12](https://github.com/appium/appium-safari-driver/compare/v3.5.11...v3.5.12) (2024-04-10)


### Bug Fixes

* Linter ([#116](https://github.com/appium/appium-safari-driver/issues/116)) ([bdb7469](https://github.com/appium/appium-safari-driver/commit/bdb7469a6577b17fc718db6575a6304fee71a0ce))


### Miscellaneous Chores

* Remove extra imports ([6c27bda](https://github.com/appium/appium-safari-driver/commit/6c27bdaf53da0c10bab5e52afc76ebb6ebc0cb8c))

## [3.5.11](https://github.com/appium/appium-safari-driver/compare/v3.5.10...v3.5.11) (2024-03-07)


### Miscellaneous Chores

* bump typescript ([a079a3a](https://github.com/appium/appium-safari-driver/commit/a079a3ad6f077dd568a7b311e25af5acdf447851))

## [3.5.10](https://github.com/appium/appium-safari-driver/compare/v3.5.9...v3.5.10) (2024-01-16)


### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 22.0.12 to 23.0.0 ([#103](https://github.com/appium/appium-safari-driver/issues/103)) ([f88dc7c](https://github.com/appium/appium-safari-driver/commit/f88dc7c86be7c85dc6998aad247f77f66329024a))

## [3.5.9](https://github.com/appium/appium-safari-driver/compare/v3.5.8...v3.5.9) (2023-12-02)


### Miscellaneous Chores

* update the release build ([#100](https://github.com/appium/appium-safari-driver/issues/100)) ([2027010](https://github.com/appium/appium-safari-driver/commit/20270101b6f0977ec7fffaf2741b59a2939d81ee))

## [3.5.8](https://github.com/appium/appium-safari-driver/compare/v3.5.7...v3.5.8) (2023-11-08)


### Miscellaneous Chores

* use omit to prune dev and peer ([#96](https://github.com/appium/appium-safari-driver/issues/96)) ([50032d6](https://github.com/appium/appium-safari-driver/commit/50032d60ba2c354be3374458bd9ab3bccce51c21))

## [3.5.7](https://github.com/appium/appium-safari-driver/compare/v3.5.6...v3.5.7) (2023-11-06)


### Miscellaneous Chores

* **deps-dev:** bump @types/sinon from 10.0.20 to 17.0.0 ([#95](https://github.com/appium/appium-safari-driver/issues/95)) ([a782c12](https://github.com/appium/appium-safari-driver/commit/a782c1202489fca0e9419810e6312fcd8a1fd60a))

## [3.5.6](https://github.com/appium/appium-safari-driver/compare/v3.5.5...v3.5.6) (2023-11-01)


### Miscellaneous Chores

* **deps:** bump asyncbox from 2.9.4 to 3.0.0 ([#94](https://github.com/appium/appium-safari-driver/issues/94)) ([f62f562](https://github.com/appium/appium-safari-driver/commit/f62f562a60d5ab31e76e7894a3a599293342a084))

## [3.5.5](https://github.com/appium/appium-safari-driver/compare/v3.5.4...v3.5.5) (2023-10-25)


### Miscellaneous Chores

* **deps-dev:** bump @typescript-eslint/eslint-plugin from 5.62.0 to 6.9.0 ([#93](https://github.com/appium/appium-safari-driver/issues/93)) ([cf9915f](https://github.com/appium/appium-safari-driver/commit/cf9915f4498ae02d3270119723e18f04c81db955))

## [3.5.4](https://github.com/appium/appium-safari-driver/compare/v3.5.3...v3.5.4) (2023-10-24)


### Miscellaneous Chores

* **deps-dev:** bump sinon from 16.1.3 to 17.0.0 ([#92](https://github.com/appium/appium-safari-driver/issues/92)) ([41e2e0a](https://github.com/appium/appium-safari-driver/commit/41e2e0aaf67be2f21ff54f51d108b134e8c6ed10))

## [3.5.3](https://github.com/appium/appium-safari-driver/compare/v3.5.2...v3.5.3) (2023-10-20)


### Miscellaneous Chores

* **deps-dev:** bump eslint-config-prettier from 8.10.0 to 9.0.0 ([#89](https://github.com/appium/appium-safari-driver/issues/89)) ([4288be3](https://github.com/appium/appium-safari-driver/commit/4288be37d4cdd48c6e4a7b6cd7146e4ce0c9dd5a))
* **deps-dev:** bump lint-staged from 14.0.1 to 15.0.2 ([#87](https://github.com/appium/appium-safari-driver/issues/87)) ([0838ae5](https://github.com/appium/appium-safari-driver/commit/0838ae5a654799de5922fb803f957340648a069b))
* **deps-dev:** bump semantic-release from 21.1.2 to 22.0.5 ([#80](https://github.com/appium/appium-safari-driver/issues/80)) ([d033993](https://github.com/appium/appium-safari-driver/commit/d0339936f4ad2d4dd18e08c1de0afc167d80ec4f))
* **deps-dev:** bump sinon from 15.2.0 to 16.1.3 ([#91](https://github.com/appium/appium-safari-driver/issues/91)) ([9c97ece](https://github.com/appium/appium-safari-driver/commit/9c97ece783679291b4c571520217bf94e67c5b3f))
* Use latest types ([7a610b5](https://github.com/appium/appium-safari-driver/commit/7a610b5a300f4027a109c1dab651a1cadc8e9b69))

## [3.5.2](https://github.com/appium/appium-safari-driver/compare/v3.5.1...v3.5.2) (2023-08-28)


### Miscellaneous Chores

* **deps-dev:** bump conventional-changelog-conventionalcommits ([#70](https://github.com/appium/appium-safari-driver/issues/70)) ([0e4b2c6](https://github.com/appium/appium-safari-driver/commit/0e4b2c634969159a4a2bc2450d53b44ab2c60ffa))

## [3.5.1](https://github.com/appium/appium-safari-driver/compare/v3.5.0...v3.5.1) (2023-08-25)


### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 20.1.3 to 21.1.0 ([#69](https://github.com/appium/appium-safari-driver/issues/69)) ([2e363e1](https://github.com/appium/appium-safari-driver/commit/2e363e18d3215ebb5b26fb8bc59ceaf47fb3b071))

## [3.5.0](https://github.com/appium/appium-safari-driver/compare/v3.4.0...v3.5.0) (2023-08-18)


### Features

* Switch babel to typescript ([#65](https://github.com/appium/appium-safari-driver/issues/65)) ([e49d833](https://github.com/appium/appium-safari-driver/commit/e49d833c5d3b7d7dd52a9e36f4ee602eb0952c49))


### Miscellaneous Chores

* **deps-dev:** bump lint-staged from 13.3.0 to 14.0.0 ([#64](https://github.com/appium/appium-safari-driver/issues/64)) ([67a4e75](https://github.com/appium/appium-safari-driver/commit/67a4e75606122166ad206a4ced07491b9a7fac86))

## [3.4.0](https://github.com/appium/appium-safari-driver/compare/v3.3.4...v3.4.0) (2023-07-14)


### Features

* add acceptInsecureCerts as safaridriver 15.4+ have it ([#63](https://github.com/appium/appium-safari-driver/issues/63)) ([0bf746a](https://github.com/appium/appium-safari-driver/commit/0bf746a3455c61313aeca0a75e9ee0877bc1661b))

## [3.3.4](https://github.com/appium/appium-safari-driver/compare/v3.3.3...v3.3.4) (2023-07-14)


### Miscellaneous Chores

* **deps-dev:** bump conventional-changelog-conventionalcommits ([#59](https://github.com/appium/appium-safari-driver/issues/59)) ([911cbd4](https://github.com/appium/appium-safari-driver/commit/911cbd4d200a5dcce7eac2fd893050874f889414))

## [3.3.3](https://github.com/appium/appium-safari-driver/compare/v3.3.2...v3.3.3) (2023-04-10)


### Miscellaneous Chores

* **deps-dev:** bump rimraf from 4.4.1 to 5.0.0 ([#54](https://github.com/appium/appium-safari-driver/issues/54)) ([c5aed74](https://github.com/appium/appium-safari-driver/commit/c5aed746b594763e26f543647ef452f58fe0e223))

## [3.3.2](https://github.com/appium/appium-safari-driver/compare/v3.3.1...v3.3.2) (2023-01-17)


### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 19.0.5 to 20.0.2 ([#49](https://github.com/appium/appium-safari-driver/issues/49)) ([3ef94f6](https://github.com/appium/appium-safari-driver/commit/3ef94f6d9c076a812348a78e5bb59209424a3903))

## [3.3.1](https://github.com/appium/appium-safari-driver/compare/v3.3.0...v3.3.1) (2023-01-13)


### Miscellaneous Chores

* **deps-dev:** bump rimraf from 3.0.2 to 4.0.4 ([#51](https://github.com/appium/appium-safari-driver/issues/51)) ([f962fdb](https://github.com/appium/appium-safari-driver/commit/f962fdbfbf48ae43c62811703ee6bc973763400a))

## [3.3.0](https://github.com/appium/appium-safari-driver/compare/v3.2.7...v3.3.0) (2023-01-12)


### Features

* Add newMethodMap ([#50](https://github.com/appium/appium-safari-driver/issues/50)) ([5ec5df0](https://github.com/appium/appium-safari-driver/commit/5ec5df03c70d5ffddad6f65e81f67e23a6cef8d7))

## [3.2.7](https://github.com/appium/appium-safari-driver/compare/v3.2.6...v3.2.7) (2022-12-05)


### Miscellaneous Chores

* **deps-dev:** bump webdriverio from 7.27.0 to 8.0.5 ([#48](https://github.com/appium/appium-safari-driver/issues/48)) ([2b0f9a9](https://github.com/appium/appium-safari-driver/commit/2b0f9a9b468bd5de0b686125d8241327633fd711))

## [3.2.6](https://github.com/appium/appium-safari-driver/compare/v3.2.5...v3.2.6) (2022-12-01)


### Miscellaneous Chores

* update releaserc ([#46](https://github.com/appium/appium-safari-driver/issues/46)) ([4b802b1](https://github.com/appium/appium-safari-driver/commit/4b802b17b252f92761c52d24c0d04ffe5180fe82))

## [3.2.5](https://github.com/appium/appium-safari-driver/compare/v3.2.4...v3.2.5) (2022-11-29)

## [3.2.4](https://github.com/appium/appium-safari-driver/compare/v3.2.3...v3.2.4) (2022-11-06)

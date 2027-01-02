# Changelog

## [1.35.2](https://github.com/sondresjolyst/garge-app/compare/v1.35.1...v1.35.2) (2027-01-02)


### Bug Fixes

* **devices:** retry a failed DeviceHub connection with a short backoff ([#783](https://github.com/sondresjolyst/garge-app/issues/783)) ([b6b3cbe](https://github.com/sondresjolyst/garge-app/commit/b6b3cbe3974905817a2dba401fc3d78718978adb))

## [1.35.1](https://github.com/sondresjolyst/garge-app/compare/v1.35.0...v1.35.1) (2027-01-01)


### Bug Fixes

* **deps:** update app-kit to 1.17.1 ([#780](https://github.com/sondresjolyst/garge-app/issues/780)) ([6cbe66f](https://github.com/sondresjolyst/garge-app/commit/6cbe66f40031f2e54a08e9b51e7d7613fbbc6057))
* **nav:** keep the floating nav within the screen at large text sizes ([#777](https://github.com/sondresjolyst/garge-app/issues/777)) ([bebc716](https://github.com/sondresjolyst/garge-app/commit/bebc716231c506a3626b3f39646f7d7f9edd1942)), closes [#773](https://github.com/sondresjolyst/garge-app/issues/773)

## [1.35.0](https://github.com/sondresjolyst/garge-app/compare/v1.34.2...v1.35.0) (2026-12-31)


### Features

* **consent:** replace the cookie notice with the app-kit consent banner ([#772](https://github.com/sondresjolyst/garge-app/issues/772)) ([554e981](https://github.com/sondresjolyst/garge-app/commit/554e981e2ae7268fbdf4b3c714f5550785ad5361)), closes [#736](https://github.com/sondresjolyst/garge-app/issues/736)

## [1.34.2](https://github.com/sondresjolyst/garge-app/compare/v1.34.1...v1.34.2) (2026-12-28)


### Dependencies

* **docker:** update node from 26.15.0-slim to 26.15.1-slim ([eda4cb3](https://github.com/sondresjolyst/garge-app/commit/eda4cb3ab8cfb9e7b6850e03bec839b119c2c799))

## [1.34.1](https://github.com/sondresjolyst/garge-app/compare/v1.34.0...v1.34.1) (2026-12-28)


### Dependencies

* **npm:** update @sjolystinnovation/app-kit from 1.13.1 to 1.15.0 ([e3fd85b](https://github.com/sondresjolyst/garge-app/commit/e3fd85b596285230090265567a865bdc9cbbe323))
* **npm:** update next from 16.5.1 to 16.5.3 ([b396f37](https://github.com/sondresjolyst/garge-app/commit/b396f37580fa48945268929f251ac22b8551b04f))

## [1.34.0](https://github.com/sondresjolyst/garge-app/compare/v1.33.0...v1.34.0) (2026-12-24)


### Features

* **admin:** make a missing order invoice PDF from the orders page ([#762](https://github.com/sondresjolyst/garge-app/issues/762)) ([049b918](https://github.com/sondresjolyst/garge-app/commit/049b91815e0f95dd95f49a5c05afe3f76547baa0))


### Bug Fixes

* **shop:** add a close button to the payment window ([#760](https://github.com/sondresjolyst/garge-app/issues/760)) ([6e1e2e4](https://github.com/sondresjolyst/garge-app/commit/6e1e2e45ba466582121d5b87c08d989dd78f3202))

## [1.33.0](https://github.com/sondresjolyst/garge-app/compare/v1.32.1...v1.33.0) (2026-12-24)


### Features

* **admin:** clear a waiting agreement stop on the subscriptions page ([#754](https://github.com/sondresjolyst/garge-app/issues/754)) ([a6696a0](https://github.com/sondresjolyst/garge-app/commit/a6696a04e2621421519f02cead9d72c41f068e3a)), closes [#717](https://github.com/sondresjolyst/garge-app/issues/717)
* **ui:** open overlays with text fields as full-screen views on phones ([#759](https://github.com/sondresjolyst/garge-app/issues/759)) ([1feeb2c](https://github.com/sondresjolyst/garge-app/commit/1feeb2ca9bd8f67b76db0dabb17806610609f46d)), closes [#742](https://github.com/sondresjolyst/garge-app/issues/742)


### Bug Fixes

* **back:** close an overlay opened after a link with one step back ([#757](https://github.com/sondresjolyst/garge-app/issues/757)) ([86e7233](https://github.com/sondresjolyst/garge-app/commit/86e72334e835be9e8c009867aa06814cd86fffbc)), closes [#755](https://github.com/sondresjolyst/garge-app/issues/755)
* **dashboard:** fit device cards to their column on iOS 18 ([#734](https://github.com/sondresjolyst/garge-app/issues/734)) ([eb9efb2](https://github.com/sondresjolyst/garge-app/commit/eb9efb23e5b35a3e44a481e29bd755ac43be9dbb)), closes [#733](https://github.com/sondresjolyst/garge-app/issues/733)
* **date-picker:** open the calendar without the phone keyboard ([#752](https://github.com/sondresjolyst/garge-app/issues/752)) ([69a95b4](https://github.com/sondresjolyst/garge-app/commit/69a95b4166487cc795cf18b943e6d63de55b3234)), closes [#743](https://github.com/sondresjolyst/garge-app/issues/743)
* **drawers:** lock page scroll behind drawers and close the rule form on back ([#746](https://github.com/sondresjolyst/garge-app/issues/746)) ([405cc49](https://github.com/sondresjolyst/garge-app/commit/405cc499d2b2ddb4496157d7bca6d56cc5765159)), closes [#738](https://github.com/sondresjolyst/garge-app/issues/738) [#739](https://github.com/sondresjolyst/garge-app/issues/739)
* **forms:** give selects and date fields the app's padding and height on iOS 18 ([#753](https://github.com/sondresjolyst/garge-app/issues/753)) ([d01bda6](https://github.com/sondresjolyst/garge-app/commit/d01bda6f52a279ebb583c7922804d7bd656a4a2e)), closes [#740](https://github.com/sondresjolyst/garge-app/issues/740)
* **layout:** keep the cart button and toasts clear of the bottom notices and nav ([#750](https://github.com/sondresjolyst/garge-app/issues/750)) ([710e5c4](https://github.com/sondresjolyst/garge-app/commit/710e5c4cada56ae54d6f1c1f48486f3c6ad0ff3d)), closes [#741](https://github.com/sondresjolyst/garge-app/issues/741) [#745](https://github.com/sondresjolyst/garge-app/issues/745)
* **layout:** wrap long names inside cards and rows ([#749](https://github.com/sondresjolyst/garge-app/issues/749)) ([d8085c2](https://github.com/sondresjolyst/garge-app/commit/d8085c280034f2e178e7a5c307a06211d7486488)), closes [#744](https://github.com/sondresjolyst/garge-app/issues/744)
* **modals:** keep the page still and the modal above the keyboard on iPhone ([#756](https://github.com/sondresjolyst/garge-app/issues/756)) ([ab396b6](https://github.com/sondresjolyst/garge-app/commit/ab396b64f62be6e67edc084deabd06061872a64a)), closes [#742](https://github.com/sondresjolyst/garge-app/issues/742)
* **overlays:** close an overlay opened on page load with back after the first tap ([#748](https://github.com/sondresjolyst/garge-app/issues/748)) ([988fc05](https://github.com/sondresjolyst/garge-app/commit/988fc0592a5aec9dc13410b78340b24e42db489e)), closes [#747](https://github.com/sondresjolyst/garge-app/issues/747)

## [1.32.1](https://github.com/sondresjolyst/garge-app/compare/v1.32.0...v1.32.1) (2026-12-23)


### Bug Fixes

* stop the page from bouncing sideways on touch screens ([#730](https://github.com/sondresjolyst/garge-app/issues/730)) ([96a0278](https://github.com/sondresjolyst/garge-app/commit/96a0278c9c59c241fac0213398f7e1c95b7ec70d)), closes [#729](https://github.com/sondresjolyst/garge-app/issues/729)

## [1.32.0](https://github.com/sondresjolyst/garge-app/compare/v1.31.1...v1.32.0) (2026-12-22)


### Features

* close drawers and dialogs with the phone back gesture ([#727](https://github.com/sondresjolyst/garge-app/issues/727)) ([d91bdfe](https://github.com/sondresjolyst/garge-app/commit/d91bdfef631a57b07c8b20769940f8e2a26a9634)), closes [#726](https://github.com/sondresjolyst/garge-app/issues/726)

## [1.31.1](https://github.com/sondresjolyst/garge-app/compare/v1.31.0...v1.31.1) (2026-12-22)


### Bug Fixes

* turn off pinch, double-tap and input focus zoom on phones and tablets ([#724](https://github.com/sondresjolyst/garge-app/issues/724)) ([d709ff5](https://github.com/sondresjolyst/garge-app/commit/d709ff56974935f87cd01e414d0c9452d6447ade)), closes [#723](https://github.com/sondresjolyst/garge-app/issues/723)

## [1.31.0](https://github.com/sondresjolyst/garge-app/compare/v1.30.0...v1.31.0) (2026-12-22)


### Features

* **auth:** use the AppKit.Auth sign-up routes and error codes ([#721](https://github.com/sondresjolyst/garge-app/issues/721)) ([8bc6ec1](https://github.com/sondresjolyst/garge-app/commit/8bc6ec1814796e1be8dfc792c22b781a16e1821d))

## [1.30.0](https://github.com/sondresjolyst/garge-app/compare/v1.29.0...v1.30.0) (2026-12-21)


### Features

* **automation:** show paused rules and the sensor off message ([#718](https://github.com/sondresjolyst/garge-app/issues/718)) ([2c27bf1](https://github.com/sondresjolyst/garge-app/commit/2c27bf196896b69010345113649603d42fbf8d99))


### Bug Fixes

* **text:** drop em dashes from the app text ([#720](https://github.com/sondresjolyst/garge-app/issues/720)) ([feb025c](https://github.com/sondresjolyst/garge-app/commit/feb025c11e0ab59ce98551078b7a034c847a34a7)), closes [#719](https://github.com/sondresjolyst/garge-app/issues/719)


### Dependencies

* **npm:** update next from 16.5.0 to 16.5.1 ([0f93e78](https://github.com/sondresjolyst/garge-app/commit/0f93e78afe857f3697aaea6a38e501c1741c22a6))

## [1.29.0](https://github.com/sondresjolyst/garge-app/compare/v1.28.5...v1.29.0) (2026-12-16)


### Features

* ask before deleting a photo ([#712](https://github.com/sondresjolyst/garge-app/issues/712)) ([914d87f](https://github.com/sondresjolyst/garge-app/commit/914d87fb614db9872f9fdc55feef29cb6787ceeb))

## [1.28.5](https://github.com/sondresjolyst/garge-app/compare/v1.28.4...v1.28.5) (2026-12-16)


### Bug Fixes

* keep the session through a phone waking or starting offline, and turn off zoom in the installed app ([#709](https://github.com/sondresjolyst/garge-app/issues/709)) ([311f578](https://github.com/sondresjolyst/garge-app/commit/311f57860e3521da4d0c431e906ecccca5997719))

## [1.28.4](https://github.com/sondresjolyst/garge-app/compare/v1.28.3...v1.28.4) (2026-12-13)


### Dependencies

* **docker:** update node from 26.14.0-slim to 26.15.0-slim ([e5e1505](https://github.com/sondresjolyst/garge-app/commit/e5e1505df84bc4039a3b866aefe0b7dcf50d7579))
* **npm:** update @sjolystinnovation/app-kit from 1.9.1 to 1.11.0 ([6acf055](https://github.com/sondresjolyst/garge-app/commit/6acf0556c3062a9ce3ce3320424fedca8776c29a))
* **npm:** update axios from 1.21.1 to 1.22.0 ([ed770ad](https://github.com/sondresjolyst/garge-app/commit/ed770ad85cf720618390c69e4c576359e51d1a2a))
* **npm:** update next from 16.4.6 to 16.5.0 ([ed770ad](https://github.com/sondresjolyst/garge-app/commit/ed770ad85cf720618390c69e4c576359e51d1a2a))

## [1.28.3](https://github.com/sondresjolyst/garge-app/compare/v1.28.2...v1.28.3) (2026-12-06)


### Bug Fixes

* **session:** show the session expiry banner at the top ([#698](https://github.com/sondresjolyst/garge-app/issues/698)) ([5dd37f8](https://github.com/sondresjolyst/garge-app/commit/5dd37f832bdcd87366d957c4353b6ecac4a6a062))


### Dependencies

* **docker:** update node from 26.13.1-slim to 26.14.0-slim ([1643d7e](https://github.com/sondresjolyst/garge-app/commit/1643d7e2406feb33f774f7788439dce2201268e8))
* **docker:** update node from e6bedef to abe7e5a ([f72922b](https://github.com/sondresjolyst/garge-app/commit/f72922bd47a6095594ffd59118d374e8389e861f))

## [1.28.2](https://github.com/sondresjolyst/garge-app/compare/v1.28.1...v1.28.2) (2026-11-22)


### Dependencies

* **npm:** update @microsoft/signalr from 10.0.11 to 11.0.0 ([d32a7a6](https://github.com/sondresjolyst/garge-app/commit/d32a7a6780c1c97dfe92cb1c25be8e0891d8b225))
* **npm:** update @sjolystinnovation/app-kit from 1.6.1 to 1.7.0 ([30b75db](https://github.com/sondresjolyst/garge-app/commit/30b75dbedc08fb380ea62ce5c39da60d37babe8f))
* **npm:** update axios from 1.21.0 to 1.21.1 ([3ff7d2b](https://github.com/sondresjolyst/garge-app/commit/3ff7d2b70542370d7d1079c7ab012ba8d35f1844))
* **npm:** update next from 16.4.5 to 16.4.6 ([3ff7d2b](https://github.com/sondresjolyst/garge-app/commit/3ff7d2b70542370d7d1079c7ab012ba8d35f1844))

## [1.28.1](https://github.com/sondresjolyst/garge-app/compare/v1.28.0...v1.28.1) (2026-11-15)


### Bug Fixes

* **home:** send an ended session to the login page ([#676](https://github.com/sondresjolyst/garge-app/issues/676)) ([710ac52](https://github.com/sondresjolyst/garge-app/commit/710ac52d4b7939d5cab3504e46e260c44b70d8fe))
* **layout:** drop the hardcoded title from the root layout ([#679](https://github.com/sondresjolyst/garge-app/issues/679)) ([670c448](https://github.com/sondresjolyst/garge-app/commit/670c4487c9f6d2743cea3b400cc8e0690dbd964b)), closes [#650](https://github.com/sondresjolyst/garge-app/issues/650)
* **marketing:** match the setup FAQ to the Help page ([#684](https://github.com/sondresjolyst/garge-app/issues/684)) ([858d403](https://github.com/sondresjolyst/garge-app/commit/858d40375b1bf895a88f7002c88168c0fe3a1580)), closes [#647](https://github.com/sondresjolyst/garge-app/issues/647)
* **setup:** check the pairing status while the wizard waits for a device ([#686](https://github.com/sondresjolyst/garge-app/issues/686)) ([60296e4](https://github.com/sondresjolyst/garge-app/commit/60296e4c3db339bb0095ed2aba66478e3b94fce0)), closes [#651](https://github.com/sondresjolyst/garge-app/issues/651)
* **share:** describe what an Edit share grants ([#685](https://github.com/sondresjolyst/garge-app/issues/685)) ([8f0dfbb](https://github.com/sondresjolyst/garge-app/commit/8f0dfbb5895e7c170b08e71fb8699dd98820f121)), closes [#648](https://github.com/sondresjolyst/garge-app/issues/648)
* **share:** keep the share button inside the dialog at phone width ([#682](https://github.com/sondresjolyst/garge-app/issues/682)) ([6920377](https://github.com/sondresjolyst/garge-app/commit/6920377d0c0be0d834f65ffc5abcd2b30e15ecdf)), closes [#649](https://github.com/sondresjolyst/garge-app/issues/649)


### Dependencies

* **docker:** update node from 26.13.0-slim to 26.13.1-slim ([58c4491](https://github.com/sondresjolyst/garge-app/commit/58c44914563bfb7cd1540df82926b4ec0902b7fb))
* **npm:** update axios from 1.20.0 to 1.21.0 ([0ceb531](https://github.com/sondresjolyst/garge-app/commit/0ceb5310c730c22b0a72830dfffaa57c76495dee))
* **npm:** update next from 16.4.3 to 16.4.5 ([0ceb531](https://github.com/sondresjolyst/garge-app/commit/0ceb5310c730c22b0a72830dfffaa57c76495dee))

## [1.28.0](https://github.com/sondresjolyst/garge-app/compare/v1.27.0...v1.28.0) (2026-11-08)


### Features

* **charts:** replace ApexCharts with ECharts ([#675](https://github.com/sondresjolyst/garge-app/issues/675)) ([c90b8ee](https://github.com/sondresjolyst/garge-app/commit/c90b8eefd587008c84d775fe4e3f5d3324a4ed19))


### Dependencies

* **docker:** update node from 26.12.1-slim to 26.13.0-slim ([67ac013](https://github.com/sondresjolyst/garge-app/commit/67ac013ef015dfb2c6c638c54abed9544a50ee43))
* **npm:** update @heroicons/react from ^2.2.0 to 2.2.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update @microsoft/signalr from ^10.0.11 to 10.0.11 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update @sjolystinnovation/app-kit from ^1.6.1 to 1.6.1 ([fd5df0d](https://github.com/sondresjolyst/garge-app/commit/fd5df0d1192a619b373fa053d081d1fbaca6b3c4))
* **npm:** update apexcharts from ^7.8.0 to 7.8.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update apexcharts to 8.7.0 ([#673](https://github.com/sondresjolyst/garge-app/issues/673)) ([ef7ab1d](https://github.com/sondresjolyst/garge-app/commit/ef7ab1d45b0dcb1e2f320b8e5e1d36c357748620))
* **npm:** update axios from ^1.20.0 to 1.20.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update date-fns from ^4.4.0 to 4.4.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update js-cookie from ^3.0.8 to 3.0.8 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update next from ^16.4.3 to 16.4.3 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update next-auth from ^4.24.15 to 4.24.15 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update react from ^19.3.1 to 19.3.1 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update react-apexcharts from ^2.1.1 to 2.1.1 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update react-datepicker from ^9.1.0 to 9.1.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update react-dom from ^19.3.1 to 19.3.1 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update react-markdown from ^10.1.0 to 10.1.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update rehype-sanitize from ^6.0.0 to 6.0.0 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update remark-gfm from ^4.0.1 to 4.0.1 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update sonner from ^2.0.8 to 2.0.8 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update uuid from ^14.0.0 to 14.0.3 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))
* **npm:** update zod from ^4.6.7 to 4.6.7 ([087cf57](https://github.com/sondresjolyst/garge-app/commit/087cf5742d08b3577d12837c0125d1893faadb19))

## [1.27.0](https://github.com/sondresjolyst/garge-app/compare/v1.26.0...v1.27.0) (2026-11-04)


### Features

* **battery:** update the battery health panel for settled voltage signals ([#660](https://github.com/sondresjolyst/garge-app/issues/660)) ([20c99b4](https://github.com/sondresjolyst/garge-app/commit/20c99b415991ddde163370b73419f11dc9dffbde))


### Bug Fixes

* **battery:** update the reanalyze description and the Status tooltip for sensor access ([#662](https://github.com/sondresjolyst/garge-app/issues/662)) ([04aaf7a](https://github.com/sondresjolyst/garge-app/commit/04aaf7adc76ed0ac39fc4efaab61207cd2e26fc9))

## [1.26.0](https://github.com/sondresjolyst/garge-app/compare/v1.25.3...v1.26.0) (2026-11-03)


### Features

* **help:** add public help pages and the printable manual ([#646](https://github.com/sondresjolyst/garge-app/issues/646)) ([4180e5b](https://github.com/sondresjolyst/garge-app/commit/4180e5b48f38e9e5df68686d6e55ebba22de978e))

## [1.25.3](https://github.com/sondresjolyst/garge-app/compare/v1.25.2...v1.25.3) (2026-11-01)


### Dependencies

* **npm:** update uuid from ^11.1.1 to ^14.0.0 ([7778d83](https://github.com/sondresjolyst/garge-app/commit/7778d8325cfb4627f65ed54f55c59a8620dc17df))

## [1.25.2](https://github.com/sondresjolyst/garge-app/compare/v1.25.1...v1.25.2) (2026-10-25)


### Bug Fixes

* **auth:** use the app-kit credentials sign-in ([#638](https://github.com/sondresjolyst/garge-app/issues/638)) ([9e6935b](https://github.com/sondresjolyst/garge-app/commit/9e6935bed7ae59a6f904bb3e0a68c60830302799))

## [1.25.1](https://github.com/sondresjolyst/garge-app/compare/v1.25.0...v1.25.1) (2026-10-25)


### Bug Fixes

* **auth:** read the login page session from the session provider ([#635](https://github.com/sondresjolyst/garge-app/issues/635)) ([ddbf6ad](https://github.com/sondresjolyst/garge-app/commit/ddbf6ad7ac14fb0281737b54d2d1f865ecb81af3)), closes [#631](https://github.com/sondresjolyst/garge-app/issues/631)
* **register:** hold the form until the session check settles ([#637](https://github.com/sondresjolyst/garge-app/issues/637)) ([f040767](https://github.com/sondresjolyst/garge-app/commit/f040767c0bf07e271719e3e5ad275b9162e95182))

## [1.25.0](https://github.com/sondresjolyst/garge-app/compare/v1.24.5...v1.25.0) (2026-10-25)


### Features

* **vat:** send the current terms version on register and edit outside sales per month ([#633](https://github.com/sondresjolyst/garge-app/issues/633)) ([6cd4697](https://github.com/sondresjolyst/garge-app/commit/6cd4697274372d3d1f7dd09b0fd95488b3f9fec0))

## [1.24.5](https://github.com/sondresjolyst/garge-app/compare/v1.24.4...v1.24.5) (2026-10-25)


### Bug Fixes

* **auth:** remove the proxy auth gate so protected layouts are the only auth gate ([#630](https://github.com/sondresjolyst/garge-app/issues/630)) ([3c168c0](https://github.com/sondresjolyst/garge-app/commit/3c168c03c65401e9a2da4066b8de59d25eee763d))

## [1.24.4](https://github.com/sondresjolyst/garge-app/compare/v1.24.3...v1.24.4) (2026-10-25)


### Dependencies

* **npm:** bump `postcss` from 8.5.29 to 8.5.30 ([#625](https://github.com/sondresjolyst/garge-app/issues/625)) ([3df5ec3](https://github.com/sondresjolyst/garge-app/commit/3df5ec30716e1fe656bb8a23cf5ef86e3dcbc8bf))
* **npm:** bump `undici` from 8.12.2 to 8.12.3 ([#628](https://github.com/sondresjolyst/garge-app/issues/628)) ([f78cf22](https://github.com/sondresjolyst/garge-app/commit/f78cf223535048a720aac7e14d8c5cdadb2734c3))
* **npm:** bump `zod` from 4.6.5 to 4.6.7 ([#626](https://github.com/sondresjolyst/garge-app/issues/626)) ([73be775](https://github.com/sondresjolyst/garge-app/commit/73be775357602ae4b84426fc3b54992b8b610f47))
* **npm:** bump the react group with 2 updates ([#622](https://github.com/sondresjolyst/garge-app/issues/622)) ([c262964](https://github.com/sondresjolyst/garge-app/commit/c2629642c3b28f3b04d9c7963c840f76142a2ace))
* **npm:** bump the testing group with 3 updates ([#624](https://github.com/sondresjolyst/garge-app/issues/624)) ([f1d4916](https://github.com/sondresjolyst/garge-app/commit/f1d49160b417e74baa4c861108c7bd947aaf6da1))

## [1.24.3](https://github.com/sondresjolyst/garge-app/compare/v1.24.2...v1.24.3) (2026-10-23)


### Bug Fixes

* **admin:** parse comma prices with app-kit 1.4.0 and use node 26.12.1 ([#617](https://github.com/sondresjolyst/garge-app/issues/617)) ([c431211](https://github.com/sondresjolyst/garge-app/commit/c43121187e8f408d41dee98dcfabc152a0e2e0b4))

## [1.24.2](https://github.com/sondresjolyst/garge-app/compare/v1.24.1...v1.24.2) (2026-10-22)


### Bug Fixes

* **shop:** state in the cart that Garge delivers only in Norway ([#614](https://github.com/sondresjolyst/garge-app/issues/614)) ([4d002d0](https://github.com/sondresjolyst/garge-app/commit/4d002d09d7fa25a727e9819c31754dfbce5332ca))


### Dependencies

* **npm:** bump next to 16.4.2 ([#616](https://github.com/sondresjolyst/garge-app/issues/616)) ([6a9323e](https://github.com/sondresjolyst/garge-app/commit/6a9323e236456f2efb6ac2493d9529a04f27c0bc))

## [1.24.1](https://github.com/sondresjolyst/garge-app/compare/v1.24.0...v1.24.1) (2026-10-21)


### Dependencies

* **npm:** bump @sjolystinnovation/app-kit to 1.3.0 ([#610](https://github.com/sondresjolyst/garge-app/issues/610)) ([b09f04f](https://github.com/sondresjolyst/garge-app/commit/b09f04ff4b8e7780bc18e57b79d5698c5baa3d42))
* **npm:** bump `follow-redirects` from 1.16.0 to 1.16.1 ([#611](https://github.com/sondresjolyst/garge-app/issues/611)) ([193413e](https://github.com/sondresjolyst/garge-app/commit/193413e44f53f6be5d2f9f77fe8b7b93c8e7c23a))
* **npm:** bump `vite` from 8.0.16 to 8.3.5 ([#613](https://github.com/sondresjolyst/garge-app/issues/613)) ([2825704](https://github.com/sondresjolyst/garge-app/commit/2825704afcaaa2c6a3ce9085a970703995872510))

## [1.24.0](https://github.com/sondresjolyst/garge-app/compare/v1.23.0...v1.24.0) (2026-10-18)


### Features

* **devices:** connect the device stream with a hub ticket ([#606](https://github.com/sondresjolyst/garge-app/issues/606)) ([d2fce6a](https://github.com/sondresjolyst/garge-app/commit/d2fce6a3cebac91940b9cc650e8a832ca37eb65c))

## [1.23.0](https://github.com/sondresjolyst/garge-app/compare/v1.22.1...v1.23.0) (2026-10-18)


### Features

* **admin:** branding and legal pages through app-kit ([#588](https://github.com/sondresjolyst/garge-app/issues/588)) ([3b5f9ed](https://github.com/sondresjolyst/garge-app/commit/3b5f9ed5eca6a887f12b0dc328967d206e24682b)), closes [#583](https://github.com/sondresjolyst/garge-app/issues/583)
* **admin:** company details through SiteSettings ([#585](https://github.com/sondresjolyst/garge-app/issues/585)) ([8595c28](https://github.com/sondresjolyst/garge-app/commit/8595c28928df811a303cc68a241a35e144e9fe56))
* **admin:** give and take roles on the user-centric routes ([#577](https://github.com/sondresjolyst/garge-app/issues/577)) ([f382f17](https://github.com/sondresjolyst/garge-app/commit/f382f1706880bdef8dc96e2292e9dbe599c090f0))
* **admin:** move to app-kit 1.0.1 and its user, reset password and company services ([#600](https://github.com/sondresjolyst/garge-app/issues/600)) ([2793cac](https://github.com/sondresjolyst/garge-app/commit/2793caca7f6ef70c67abacad3c1ddd6d86815fc3)), closes [#592](https://github.com/sondresjolyst/garge-app/issues/592)
* **admin:** show the email stats with app-kit's EmailStatsPanel and its period picker ([#605](https://github.com/sondresjolyst/garge-app/issues/605)) ([49286d5](https://github.com/sondresjolyst/garge-app/commit/49286d5f753eae96e517f8caa99262a72fd82573))
* **admin:** show turnover against the VAT threshold ([#552](https://github.com/sondresjolyst/garge-app/issues/552)) ([d810468](https://github.com/sondresjolyst/garge-app/commit/d8104685b55c763b85e1578406fd05c592c3f9e3))
* **auth:** move the login page onto app-kit's LoginPage ([#587](https://github.com/sondresjolyst/garge-app/issues/587)) ([c85be0f](https://github.com/sondresjolyst/garge-app/commit/c85be0f6aa62c30d6eaa2a17ff716e1589ce4ccd)), closes [#580](https://github.com/sondresjolyst/garge-app/issues/580)
* **auth:** open the reset page on the last step from an emailed link ([#576](https://github.com/sondresjolyst/garge-app/issues/576)) ([ab9b918](https://github.com/sondresjolyst/garge-app/commit/ab9b918922d9e973d7999a7a7f37884c9fbe0102))
* **forms:** keep drafts of automation rules and plans so a reload or ended session loses nothing ([#572](https://github.com/sondresjolyst/garge-app/issues/572)) ([d959ccd](https://github.com/sondresjolyst/garge-app/commit/d959ccd187609b346b90485a3cef98bc29ca40a5))
* move sign-in, the API client and the session prompt to app-kit ([#545](https://github.com/sondresjolyst/garge-app/issues/545)) ([1164b27](https://github.com/sondresjolyst/garge-app/commit/1164b279c6d4601f3a69ea61dc33dfb9a1b38e66))
* **pricing:** show prices as stored, with VAT included when on ([#551](https://github.com/sondresjolyst/garge-app/issues/551)) ([14f1a13](https://github.com/sondresjolyst/garge-app/commit/14f1a138442f73b1ae34e11cb8250173052793d9))
* **seo:** serve robots.txt from app-kit, blocking crawlers outside production ([#563](https://github.com/sondresjolyst/garge-app/issues/563)) ([c9ff47e](https://github.com/sondresjolyst/garge-app/commit/c9ff47e44371d87f2f6dc1d2216da67784e3483b))
* **shop:** show partly captured and partly refunded orders ([#566](https://github.com/sondresjolyst/garge-app/issues/566)) ([5f3b961](https://github.com/sondresjolyst/garge-app/commit/5f3b9611400a42751204a079c9196d2baa282dea))
* **subscriptions:** let admins refund a subscription charge ([#574](https://github.com/sondresjolyst/garge-app/issues/574)) ([6ac889c](https://github.com/sondresjolyst/garge-app/commit/6ac889c07611654dc6f6877435fc7a73c8008533))
* **subscriptions:** schedule price increases with notice and show them on billing ([#565](https://github.com/sondresjolyst/garge-app/issues/565)) ([3791cf9](https://github.com/sondresjolyst/garge-app/commit/3791cf98ae36050dd9f925bc34fda57127155dde))
* **ui:** add an error page and use NotFoundState from app-kit ([#556](https://github.com/sondresjolyst/garge-app/issues/556)) ([fc574fc](https://github.com/sondresjolyst/garge-app/commit/fc574fc94d85353e079a9025e5a2fc444b92a67e))
* **vat:** let admins set the VAT registration date ([#573](https://github.com/sondresjolyst/garge-app/issues/573)) ([1b2f836](https://github.com/sondresjolyst/garge-app/commit/1b2f836c99d042675936b4410b6ba1d0089757d6))


### Bug Fixes

* **admin:** let the company settings form save a blank public phone ([#603](https://github.com/sondresjolyst/garge-app/issues/603)) ([71ce4f5](https://github.com/sondresjolyst/garge-app/commit/71ce4f548d2f096d1e8166188715b1a176038b47)), closes [#591](https://github.com/sondresjolyst/garge-app/issues/591)
* **auth:** keep the session prompt on signed-in pages and show why a code was refused ([#569](https://github.com/sondresjolyst/garge-app/issues/569)) ([7892284](https://github.com/sondresjolyst/garge-app/commit/78922848ad823e57818b9bfe82ce0b13739c0842))
* **auth:** treat an ended session as signed out in the proxy and on the login page ([#568](https://github.com/sondresjolyst/garge-app/issues/568)) ([340edee](https://github.com/sondresjolyst/garge-app/commit/340edee34ea82677f2d6c53a8f9df070df7feaa6))
* **build:** build the legal pages and sitemap when garge-api is down ([#601](https://github.com/sondresjolyst/garge-app/issues/601)) ([428c0d3](https://github.com/sondresjolyst/garge-app/commit/428c0d304915a4543a27d1db979708b2b3ff15c4))
* **cache:** cache the company details and purge them on admin saves, so public pages are static again ([#604](https://github.com/sondresjolyst/garge-app/issues/604)) ([1b2394f](https://github.com/sondresjolyst/garge-app/commit/1b2394fd8d7b6f363607a98cab5ebd676b4202b8)), closes [#602](https://github.com/sondresjolyst/garge-app/issues/602)
* **csp:** stop zod from trying eval, which the content security policy blocks ([#570](https://github.com/sondresjolyst/garge-app/issues/570)) ([1d32172](https://github.com/sondresjolyst/garge-app/commit/1d32172edb28cada77c36d7e56f64e1397653e8c))
* **devices:** open the sign-in again prompt when the live device stream finds the session ended ([#571](https://github.com/sondresjolyst/garge-app/issues/571)) ([72abc19](https://github.com/sondresjolyst/garge-app/commit/72abc19aa36893a07780ff84b910a1df7e7fbbc2))
* **docker:** default SITE_ENV to dev so a build without it is not crawled ([#586](https://github.com/sondresjolyst/garge-app/issues/586)) ([e88a976](https://github.com/sondresjolyst/garge-app/commit/e88a976268b7478b93cf88928dc97ae87ba5004b))
* keep error toasts quiet while the re-sign-in prompt is open ([#546](https://github.com/sondresjolyst/garge-app/issues/546)) ([6bd941d](https://github.com/sondresjolyst/garge-app/commit/6bd941dbd84239a19cab616b2cb72f0b6009c2af))
* **layout:** drop unused fonts and size the logo in CSS ([#555](https://github.com/sondresjolyst/garge-app/issues/555)) ([fe5b96d](https://github.com/sondresjolyst/garge-app/commit/fe5b96d114563e9b6f15e50f6761d45b4e91c846))
* use app-kit for admin access, session renewal, quiet error toasts and the register and reset rules ([#547](https://github.com/sondresjolyst/garge-app/issues/547)) ([c1e166e](https://github.com/sondresjolyst/garge-app/commit/c1e166e3e34ca7256e4ab29ea47d0085a97bda0f))


### Dependencies

* **app-kit:** update @sjolystinnovation/app-kit to 0.16.0 ([#575](https://github.com/sondresjolyst/garge-app/issues/575)) ([258fa0e](https://github.com/sondresjolyst/garge-app/commit/258fa0e8a27117f5b276f70d0e01d116e7664fa7))
* **docker:** bump `node` from 26.10.0-slim to 26.11.1-slim ([#594](https://github.com/sondresjolyst/garge-app/issues/594)) ([7381511](https://github.com/sondresjolyst/garge-app/commit/73815113a3ab7cfaa7b9ab1ec6cdd8be048dee2c))
* **npm:** bump @types/node from 26.6.3 to 26.6.4 in the types group ([#560](https://github.com/sondresjolyst/garge-app/issues/560)) ([3b719a4](https://github.com/sondresjolyst/garge-app/commit/3b719a4fee6450e14e24e6cbcbbc2447bfbad6e8))
* **npm:** bump @types/node from 26.6.4 to 26.6.5 in the types group ([#599](https://github.com/sondresjolyst/garge-app/issues/599)) ([d470faa](https://github.com/sondresjolyst/garge-app/commit/d470faa240d9c5e6959265baf055e366be878d3b))
* **npm:** bump `apexcharts` from 7.6.0 to 7.6.1 ([#540](https://github.com/sondresjolyst/garge-app/issues/540)) ([402c7bb](https://github.com/sondresjolyst/garge-app/commit/402c7bbf61924f395744c959be21962eab49a04d))
* **npm:** bump `apexcharts` from 7.6.1 to 7.8.0 ([#561](https://github.com/sondresjolyst/garge-app/issues/561)) ([a5c045d](https://github.com/sondresjolyst/garge-app/commit/a5c045d3cb41c403a0a0aac574fe07d890879afa))
* **npm:** bump `sharp` from 0.35.4 to 0.35.5 ([#542](https://github.com/sondresjolyst/garge-app/issues/542)) ([8bbdef1](https://github.com/sondresjolyst/garge-app/commit/8bbdef18618691f119ade424b54d6ff6174c251a))
* **npm:** bump `source-map-js` from 1.2.1 to 1.2.2 ([#543](https://github.com/sondresjolyst/garge-app/issues/543)) ([8deab18](https://github.com/sondresjolyst/garge-app/commit/8deab187457b57d19b49bad3393348ffb64a3921))
* **npm:** bump eslint-config-next from 16.3.6 to 16.3.7 in the next group ([#538](https://github.com/sondresjolyst/garge-app/issues/538)) ([a046a1b](https://github.com/sondresjolyst/garge-app/commit/a046a1b84c463ded1e5181ca9dc7dbbbc0a8f29c))
* **npm:** bump eslint-config-next from 16.3.7 to 16.3.8 in the next group ([#557](https://github.com/sondresjolyst/garge-app/issues/557)) ([a69ce89](https://github.com/sondresjolyst/garge-app/commit/a69ce89078ae18bea9701d872c1a9029b6db3aed))
* **npm:** bump postcss from 8.5.28 to 8.5.29 in the tailwind group ([#598](https://github.com/sondresjolyst/garge-app/issues/598)) ([ef6ae7e](https://github.com/sondresjolyst/garge-app/commit/ef6ae7e8e141e789173ab70235580a158a560476))
* **npm:** bump the next group across 1 directory with 2 updates ([#595](https://github.com/sondresjolyst/garge-app/issues/595)) ([b3c76f2](https://github.com/sondresjolyst/garge-app/commit/b3c76f2abfd5a24c6497fa34e5a8365c833f1d00))
* **npm:** bump the testing group across 1 directory with 2 updates ([#597](https://github.com/sondresjolyst/garge-app/issues/597)) ([e700155](https://github.com/sondresjolyst/garge-app/commit/e7001554982355d3a6e064fd81e571ee82587e31))
* **npm:** bump vitest from 5.0.2 to 5.0.3 in the testing group ([#559](https://github.com/sondresjolyst/garge-app/issues/559)) ([b0bebc7](https://github.com/sondresjolyst/garge-app/commit/b0bebc79e93bf878ddfe33617aeeccd004f2462e))

## [1.22.1](https://github.com/sondresjolyst/garge-app/compare/v1.22.0...v1.22.1) (2026-10-04)


### Dependencies

* **npm:** bump @types/node from 26.6.2 to 26.6.3 in the types group ([#531](https://github.com/sondresjolyst/garge-app/issues/531)) ([5a5f1ca](https://github.com/sondresjolyst/garge-app/commit/5a5f1caa1c56ec0a27e1d111d191471783343671))
* **npm:** bump `apexcharts` from 7.4.0 to 7.6.0 ([#532](https://github.com/sondresjolyst/garge-app/issues/532)) ([1fd63e0](https://github.com/sondresjolyst/garge-app/commit/1fd63e0737f3407bce2a4c43c36960f4bdf686cc))
* **npm:** bump `brace-expansion` from 1.1.18 to 1.1.21 ([#535](https://github.com/sondresjolyst/garge-app/issues/535)) ([a5cd4b4](https://github.com/sondresjolyst/garge-app/commit/a5cd4b47b45a5811c1c2c79e478ccc3721c8f620))
* **npm:** bump `eslint-config-next` from 16.3.5 to 16.3.6 ([#536](https://github.com/sondresjolyst/garge-app/issues/536)) ([926fc34](https://github.com/sondresjolyst/garge-app/commit/926fc34ccd90ba55e3b0997ac4b388b851578d8a))
* **npm:** bump `next` from 16.3.5 to 16.3.8 ([#534](https://github.com/sondresjolyst/garge-app/issues/534)) ([ac3a2cb](https://github.com/sondresjolyst/garge-app/commit/ac3a2cba28262b812d7039eed4f254a8cfffe6eb))
* **npm:** bump the testing group with 2 updates ([#530](https://github.com/sondresjolyst/garge-app/issues/530)) ([c8b1220](https://github.com/sondresjolyst/garge-app/commit/c8b122059dddd749a285cc448f340950df7499a4))

## [1.22.0](https://github.com/sondresjolyst/garge-app/compare/v1.21.0...v1.22.0) (2026-09-28)


### Features

* say when a sensor's hardware cannot do Garge Security ([#526](https://github.com/sondresjolyst/garge-app/issues/526)) ([86e42b2](https://github.com/sondresjolyst/garge-app/commit/86e42b21d7cfad72b0672b0fb3832dda30b4ccf4))

## [1.21.0](https://github.com/sondresjolyst/garge-app/compare/v1.20.10...v1.21.0) (2026-09-27)


### Features

* add garge security to sensor drawer ([#490](https://github.com/sondresjolyst/garge-app/issues/490)) ([0ad9f23](https://github.com/sondresjolyst/garge-app/commit/0ad9f234767a0a13614cec67723142be2f73c523))


### Bug Fixes

* type the security state instead of widening it to string ([#525](https://github.com/sondresjolyst/garge-app/issues/525)) ([c152131](https://github.com/sondresjolyst/garge-app/commit/c15213164ea932b16c9fcffa6105a454ad9a1b7e))


### Dependencies

* **npm:** bump @types/node from 26.5.1 to 26.6.2 in the types group ([#522](https://github.com/sondresjolyst/garge-app/issues/522)) ([63ce2b8](https://github.com/sondresjolyst/garge-app/commit/63ce2b8e370ce46f02a6e0d7779ceb50d14ac0fc))
* **npm:** bump `apexcharts` from 7.3.0 to 7.4.0 ([#523](https://github.com/sondresjolyst/garge-app/issues/523)) ([cd50f76](https://github.com/sondresjolyst/garge-app/commit/cd50f768570ea14749f3cc96b8ebc59d8a1662d3))
* **npm:** bump the testing group with 2 updates ([#521](https://github.com/sondresjolyst/garge-app/issues/521)) ([300a145](https://github.com/sondresjolyst/garge-app/commit/300a145d1eabe5ef327807ee6a1a1c9ab4e3b416))

## [1.20.10](https://github.com/sondresjolyst/garge-app/compare/v1.20.9...v1.20.10) (2026-09-26)


### Bug Fixes

* show the company legal name as Sjølyst Innovation AS ([#517](https://github.com/sondresjolyst/garge-app/issues/517)) ([339429a](https://github.com/sondresjolyst/garge-app/commit/339429a3c59b52c59709d18731fd186a41452e84))

## [1.20.9](https://github.com/sondresjolyst/garge-app/compare/v1.20.8...v1.20.9) (2026-09-25)


### Bug Fixes

* harden the image and the response headers ([#512](https://github.com/sondresjolyst/garge-app/issues/512)) ([088b751](https://github.com/sondresjolyst/garge-app/commit/088b751b669a374cfb0b69dc612a200e931e7161))

## [1.20.8](https://github.com/sondresjolyst/garge-app/compare/v1.20.7...v1.20.8) (2026-09-21)


### Dependencies

* **docker:** bump `node` from 23.10.0-slim to 26.8-slim ([#503](https://github.com/sondresjolyst/garge-app/issues/503)) ([9f83a6f](https://github.com/sondresjolyst/garge-app/commit/9f83a6f8fba2a2517b970abd2ec47058bd7dc13c))
* **npm:** bump @types/node from 26.4.0 to 26.5.0 in the types group ([#498](https://github.com/sondresjolyst/garge-app/issues/498)) ([9d9f994](https://github.com/sondresjolyst/garge-app/commit/9d9f994642047b45235577d1f1dad64a42510873))
* **npm:** bump `@eslint/eslintrc` from 3.3.6 to 3.3.7 ([#500](https://github.com/sondresjolyst/garge-app/issues/500)) ([1c676b2](https://github.com/sondresjolyst/garge-app/commit/1c676b2a07b796222d79bb5fe73c7302be5069f3))
* **npm:** bump `@types/node` from 26.5.0 to 26.5.1 ([#507](https://github.com/sondresjolyst/garge-app/issues/507)) ([0d6b034](https://github.com/sondresjolyst/garge-app/commit/0d6b0348905bc9c7512759da63d5dd8d3ab30d26))
* **npm:** bump `apexcharts` from 6.10.0 to 7.1.0 ([#502](https://github.com/sondresjolyst/garge-app/issues/502)) ([d5aad4e](https://github.com/sondresjolyst/garge-app/commit/d5aad4e8a176a421a008f2d38660727a1e9c80b2))
* **npm:** bump `apexcharts` from 6.10.0 to 7.1.0 ([#502](https://github.com/sondresjolyst/garge-app/issues/502)) ([df9e761](https://github.com/sondresjolyst/garge-app/commit/df9e761d5776fbba1369242e9d2271b6e5879fd1))
* **npm:** bump `apexcharts` from 7.1.0 to 7.3.0 ([#508](https://github.com/sondresjolyst/garge-app/issues/508)) ([6f874d2](https://github.com/sondresjolyst/garge-app/commit/6f874d20dfc9523f942362122cb0a0a932d272a5))
* **npm:** bump `axios` from 1.19.0 to 1.20.0 ([#499](https://github.com/sondresjolyst/garge-app/issues/499)) ([082c967](https://github.com/sondresjolyst/garge-app/commit/082c96724e6385987a4df4fdbf81fae821a00b67))
* **npm:** bump the next group across 1 directory with 2 updates ([#506](https://github.com/sondresjolyst/garge-app/issues/506)) ([bb1c532](https://github.com/sondresjolyst/garge-app/commit/bb1c532eb9c82ecc5cd132b6c805b2e5d79dbf45))
* **npm:** bump the react group across 1 directory with 4 updates ([#505](https://github.com/sondresjolyst/garge-app/issues/505)) ([1ac092c](https://github.com/sondresjolyst/garge-app/commit/1ac092cb2be15092d9622744bbce69b12cb625b6))

## [1.20.7](https://github.com/sondresjolyst/garge-app/compare/v1.20.6...v1.20.7) (2026-09-13)


### Dependencies

* **npm:** bump `@types/react-dom` from 19.2.5 to 19.2.7 ([#492](https://github.com/sondresjolyst/garge-app/issues/492)) ([860cae8](https://github.com/sondresjolyst/garge-app/commit/860cae8b9ab8693ed573ee50e3cb3c65070657bb))
* **npm:** bump `eslint` from 10.9.1 to 10.10.0 ([#494](https://github.com/sondresjolyst/garge-app/issues/494)) ([3017000](https://github.com/sondresjolyst/garge-app/commit/301700032a71db5867d3b16db69c852d41abd59d))
* **npm:** bump `js-yaml` from 4.3.1 to 4.3.2 ([#489](https://github.com/sondresjolyst/garge-app/issues/489)) ([365d557](https://github.com/sondresjolyst/garge-app/commit/365d557198a731cfcb501a1542f539d2f4af2dff))
* **npm:** bump `sharp` from 0.35.3 to 0.35.4 ([#487](https://github.com/sondresjolyst/garge-app/issues/487)) ([843ded7](https://github.com/sondresjolyst/garge-app/commit/843ded7dd86b140599a05d3508708e39f3b4b742))
* **npm:** bump postcss from 8.5.26 to 8.5.28 in the tailwind group ([#496](https://github.com/sondresjolyst/garge-app/issues/496)) ([ed963a2](https://github.com/sondresjolyst/garge-app/commit/ed963a2369ab59cd4746d94a5322d748ca4af383))
* **npm:** bump the next group across 1 directory with 2 updates ([#493](https://github.com/sondresjolyst/garge-app/issues/493)) ([6b4f837](https://github.com/sondresjolyst/garge-app/commit/6b4f83716325e4e23f98de5aad743c0867073c0e))
* **npm:** bump the testing group with 2 updates ([#495](https://github.com/sondresjolyst/garge-app/issues/495)) ([7ee50bb](https://github.com/sondresjolyst/garge-app/commit/7ee50bb04aa677aa2d859cf5ecb779dee5a4f1ea))

## [1.20.6](https://github.com/sondresjolyst/garge-app/compare/v1.20.5...v1.20.6) (2026-09-06)


### Dependencies

* **npm:** bump @types/node from 26.2.0 to 26.4.0 in the types group ([#483](https://github.com/sondresjolyst/garge-app/issues/483)) ([690c869](https://github.com/sondresjolyst/garge-app/commit/690c86932ea213a3fe7dc47764a66b5c148bb540))
* **npm:** bump `@babel/core` from 7.29.0 to 7.29.7 ([#485](https://github.com/sondresjolyst/garge-app/issues/485)) ([8be78bf](https://github.com/sondresjolyst/garge-app/commit/8be78bf4e7e9377153079703cb6bdfa962a2fa14))
* **npm:** bump `@types/react-dom` from 19.2.4 to 19.2.5 ([#479](https://github.com/sondresjolyst/garge-app/issues/479)) ([e6a3647](https://github.com/sondresjolyst/garge-app/commit/e6a364745348abeaa6bb21fb76b0baa5e781aaa9))
* **npm:** bump `browserslist` from 4.28.2 to 4.28.9 ([#486](https://github.com/sondresjolyst/garge-app/issues/486)) ([b3d6f53](https://github.com/sondresjolyst/garge-app/commit/b3d6f538ae6f222d6444a4d53564fd262792daa2))
* **npm:** bump eslint from 10.9.0 to 10.9.1 in the eslint group ([#481](https://github.com/sondresjolyst/garge-app/issues/481)) ([d0cf13d](https://github.com/sondresjolyst/garge-app/commit/d0cf13dc43b75bc8d588c4f50d34d80304a6fc52))
* **npm:** bump the next group across 1 directory with 2 updates ([#480](https://github.com/sondresjolyst/garge-app/issues/480)) ([6900be7](https://github.com/sondresjolyst/garge-app/commit/6900be7f5b8a11154a6a90f05aa1dc89e9ff98e2))
* **npm:** bump the testing group with 2 updates ([#482](https://github.com/sondresjolyst/garge-app/issues/482)) ([fe8a82a](https://github.com/sondresjolyst/garge-app/commit/fe8a82ad36e5eb233e988239625192be30d33304))

## [1.20.5](https://github.com/sondresjolyst/garge-app/compare/v1.20.4...v1.20.5) (2026-08-30)


### Dependencies

* **npm:** bump @types/react from 19.2.17 to 19.2.18 in the react group ([#468](https://github.com/sondresjolyst/garge-app/issues/468)) ([b558bd4](https://github.com/sondresjolyst/garge-app/commit/b558bd4bab4dc288277c0bfe6bf174b666778313))
* **npm:** bump `apexcharts` from 6.9.0 to 6.10.0 ([#477](https://github.com/sondresjolyst/garge-app/issues/477)) ([0fd88f8](https://github.com/sondresjolyst/garge-app/commit/0fd88f8265d670f57ea6ef493913303f984524ca))
* **npm:** bump `eslint` from 10.8.1 to 10.9.0 ([#475](https://github.com/sondresjolyst/garge-app/issues/475)) ([08794ad](https://github.com/sondresjolyst/garge-app/commit/08794ad8abc67b2e8ab526ade4245765b11a16aa))
* **npm:** bump eslint from 10.7.0 to 10.8.1 in the eslint group ([#470](https://github.com/sondresjolyst/garge-app/issues/470)) ([e8bd1bf](https://github.com/sondresjolyst/garge-app/commit/e8bd1bf2e65d621078f1bb99c37302df8260ab6f))
* **npm:** bump next from 16.3.0 to 16.3.1 in the next group ([#469](https://github.com/sondresjolyst/garge-app/issues/469)) ([ca74003](https://github.com/sondresjolyst/garge-app/commit/ca74003bb545876227e206f67760f8a50f668f94))
* **npm:** bump the next group across 1 directory with 2 updates ([#474](https://github.com/sondresjolyst/garge-app/issues/474)) ([b56bfc8](https://github.com/sondresjolyst/garge-app/commit/b56bfc8aaf137d9b5c60e45a98106ec076ff9d88))
* **npm:** bump the testing group with 2 updates ([#471](https://github.com/sondresjolyst/garge-app/issues/471)) ([939cb04](https://github.com/sondresjolyst/garge-app/commit/939cb04567cf1b018c53c4aeab7b510817092133))
* **npm:** bump the testing group with 3 updates ([#476](https://github.com/sondresjolyst/garge-app/issues/476)) ([4346e28](https://github.com/sondresjolyst/garge-app/commit/4346e28b73dfc1a9086d4c70e96d11ad3b3faa81))

## [1.20.4](https://github.com/sondresjolyst/garge-app/compare/v1.20.3...v1.20.4) (2026-08-24)


### Dependencies

* **github-actions:** bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.39.6 to 9.40.0 ([#458](https://github.com/sondresjolyst/garge-app/issues/458)) ([90cb5c7](https://github.com/sondresjolyst/garge-app/commit/90cb5c7314c903c61e75f38527dc349edb8e80e8))
* **github-actions:** bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.39.6 to 9.40.0 ([#459](https://github.com/sondresjolyst/garge-app/issues/459)) ([8a32ed8](https://github.com/sondresjolyst/garge-app/commit/8a32ed8bb69e00e74ed37b289dffd3616927ca72))
* **npm:** bump `@microsoft/signalr` from 10.0.0 to 10.0.11 ([#461](https://github.com/sondresjolyst/garge-app/issues/461)) ([b2f2f3a](https://github.com/sondresjolyst/garge-app/commit/b2f2f3adf76a8179f1161c39c6096e53622dd87d))
* **npm:** bump `@testing-library/jest-dom` from 7.0.0 to 7.0.1 ([#462](https://github.com/sondresjolyst/garge-app/issues/462)) ([7d22252](https://github.com/sondresjolyst/garge-app/commit/7d22252b1625813458d056d7b4ed08a0440b7cbd))
* **npm:** bump `@types/node` from 26.1.1 to 26.2.0 ([#464](https://github.com/sondresjolyst/garge-app/issues/464)) ([978b3fe](https://github.com/sondresjolyst/garge-app/commit/978b3fe363130813916869de024723aba5f6fbd1))
* **npm:** bump `apexcharts` from 6.8.0 to 6.9.0 ([#460](https://github.com/sondresjolyst/garge-app/issues/460)) ([96771de](https://github.com/sondresjolyst/garge-app/commit/96771def382829a3437e90353a714168afddd3ce))
* **npm:** bump `eslint-config-next` from 16.3.0 to 16.3.1 ([#463](https://github.com/sondresjolyst/garge-app/issues/463)) ([2aa4dc2](https://github.com/sondresjolyst/garge-app/commit/2aa4dc2e69ba84351f81509b56a62cd72a13450d))

## [1.20.3](https://github.com/sondresjolyst/garge-app/compare/v1.20.2...v1.20.3) (2026-08-17)


### Dependencies

* **github-actions:** bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.39.4 to 9.39.6 ([#451](https://github.com/sondresjolyst/garge-app/issues/451)) ([e33893a](https://github.com/sondresjolyst/garge-app/commit/e33893a79eb96ccb4aff6d72c01d582c1caf4a10))
* **github-actions:** bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.39.4 to 9.39.6 ([#452](https://github.com/sondresjolyst/garge-app/issues/452)) ([28fc554](https://github.com/sondresjolyst/garge-app/commit/28fc554529eec37ba4f14a553e72c1a014d5e36b))
* **npm:** bump `@testing-library/user-event` from 14.6.1 to 14.6.3 ([#453](https://github.com/sondresjolyst/garge-app/issues/453)) ([c4f3202](https://github.com/sondresjolyst/garge-app/commit/c4f32027cf545d65f875ddbab677317cf0f74a45))
* **npm:** bump `apexcharts` from 6.7.0 to 6.8.0 ([#454](https://github.com/sondresjolyst/garge-app/issues/454)) ([a53360f](https://github.com/sondresjolyst/garge-app/commit/a53360f03393591fec46a71facdb683a60fbc5ca))
* **npm:** bump `axios` from 1.18.1 to 1.19.0 ([#445](https://github.com/sondresjolyst/garge-app/issues/445)) ([d2a4412](https://github.com/sondresjolyst/garge-app/commit/d2a4412cfb06606486c184a6dbc0e3de57a22ee1))
* **npm:** bump `eslint-config-next` from 16.2.12 to 16.3.0 ([#455](https://github.com/sondresjolyst/garge-app/issues/455)) ([72790c6](https://github.com/sondresjolyst/garge-app/commit/72790c663f6b1e21882b11d9b9149b7d53b3ed64))
* **npm:** bump `postcss` from 8.5.23 to 8.5.26 ([#456](https://github.com/sondresjolyst/garge-app/issues/456)) ([0cac98f](https://github.com/sondresjolyst/garge-app/commit/0cac98ffa08afde0ff41fd541eb1648fed31b11a))
* **npm:** bump `sonner` from 2.0.7 to 2.0.8 ([#457](https://github.com/sondresjolyst/garge-app/issues/457)) ([6cd71d2](https://github.com/sondresjolyst/garge-app/commit/6cd71d258b0be31038793f35c9f974c98a07c982))

## [1.20.2](https://github.com/sondresjolyst/garge-app/compare/v1.20.1...v1.20.2) (2026-08-10)


### Dependencies

* **github-actions:** bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.39.3 to 9.39.4 ([#444](https://github.com/sondresjolyst/garge-app/issues/444)) ([94d3475](https://github.com/sondresjolyst/garge-app/commit/94d3475fd9705bc01ef81fb3a8e7c0db384e4155))
* **github-actions:** bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.39.3 to 9.39.4 ([#443](https://github.com/sondresjolyst/garge-app/issues/443)) ([f9a556e](https://github.com/sondresjolyst/garge-app/commit/f9a556ec1832037c75e7d12fb94976a3a183627e))
* **npm:** bump `@vitejs/plugin-react` from 6.0.4 to 6.0.5 ([#446](https://github.com/sondresjolyst/garge-app/issues/446)) ([cc8d19a](https://github.com/sondresjolyst/garge-app/commit/cc8d19a5c9c5be5c948c7023d5ae6051622948fe))
* **npm:** bump `apexcharts` from 6.3.0 to 6.7.0 ([#449](https://github.com/sondresjolyst/garge-app/issues/449)) ([c632e81](https://github.com/sondresjolyst/garge-app/commit/c632e81d22b2aafa49e36c500c4870b2688bb50d))
* **npm:** bump `js-yaml` from 4.3.0 to 4.3.1 ([#442](https://github.com/sondresjolyst/garge-app/issues/442)) ([9b26e84](https://github.com/sondresjolyst/garge-app/commit/9b26e841ed9f74578cc8e071f49e1b0e7adfdda4))
* **npm:** bump react-dom and @types/react-dom ([#447](https://github.com/sondresjolyst/garge-app/issues/447)) ([5868f3e](https://github.com/sondresjolyst/garge-app/commit/5868f3ee6aa2ab6bf125ea896185d0dafe63b38a))
* **npm:** bump the npm_and_yarn group across 1 directory with 4 updates ([#439](https://github.com/sondresjolyst/garge-app/issues/439)) ([00e7bf0](https://github.com/sondresjolyst/garge-app/commit/00e7bf033a707c12fa4f555e29a7155f5536a9d5))

## [1.20.1](https://github.com/sondresjolyst/garge-app/compare/v1.20.0...v1.20.1) (2026-08-02)


### Dependencies

* **github-actions:** bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.39.2 to 9.39.3 ([#431](https://github.com/sondresjolyst/garge-app/issues/431)) ([61131ad](https://github.com/sondresjolyst/garge-app/commit/61131adfc1cf13a8d7aee8b1a09c5e3e7f6eec56))
* **github-actions:** bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.39.2 to 9.39.3 ([#432](https://github.com/sondresjolyst/garge-app/issues/432)) ([3666210](https://github.com/sondresjolyst/garge-app/commit/36662100f3b40951f3ee3ea949fd965ae18ae63b))
* **npm:** bump `@testing-library/jest-dom` from 6.9.1 to 7.0.0 ([#437](https://github.com/sondresjolyst/garge-app/issues/437)) ([f37a1cb](https://github.com/sondresjolyst/garge-app/commit/f37a1cb2450384e0699642128c57cdc151b5905c))
* **npm:** bump `@vitejs/plugin-react` from 6.0.3 to 6.0.4 ([#436](https://github.com/sondresjolyst/garge-app/issues/436)) ([30d7f77](https://github.com/sondresjolyst/garge-app/commit/30d7f77042b9da7cad2bb081d18d18fa62d25113))
* **npm:** bump `eslint-config-next` from 16.2.10 to 16.2.12 ([#433](https://github.com/sondresjolyst/garge-app/issues/433)) ([40c04b4](https://github.com/sondresjolyst/garge-app/commit/40c04b4d1cb3947d736202ffeb1ed55740b4ee16))
* **npm:** bump `postcss` from 8.5.20 to 8.5.23 ([#434](https://github.com/sondresjolyst/garge-app/issues/434)) ([8de5c8e](https://github.com/sondresjolyst/garge-app/commit/8de5c8ea1946e0988e890527b754eadf5de8c1b5))

## [1.20.0](https://github.com/sondresjolyst/garge-app/compare/v1.19.3...v1.20.0) (2026-07-27)


### Features

* pairing code flow in setup wizard ([#430](https://github.com/sondresjolyst/garge-app/issues/430)) ([6891e56](https://github.com/sondresjolyst/garge-app/commit/6891e562d540259bac1cd56abd49bddd8f4aae2f))


### Dependencies

* **github-actions:** bump `actions/setup-node` from 6.4.0 to 7.0.0 ([#418](https://github.com/sondresjolyst/garge-app/issues/418)) ([65eae84](https://github.com/sondresjolyst/garge-app/commit/65eae84f5ef7c0cc89889374e1b3deeeef60c71b))

## [1.19.3](https://github.com/sondresjolyst/garge-app/compare/v1.19.2...v1.19.3) (2026-07-27)


### Dependencies

* **github-actions:** bump `actions/checkout` from 7.0.0 to 7.0.1 ([#421](https://github.com/sondresjolyst/garge-app/issues/421)) ([9527545](https://github.com/sondresjolyst/garge-app/commit/952754571a63785fe7064ee140d3b34edea59799))
* **github-actions:** bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.39.1 to 9.39.2 ([#416](https://github.com/sondresjolyst/garge-app/issues/416)) ([7e6b3c8](https://github.com/sondresjolyst/garge-app/commit/7e6b3c8e577b84aedb4f280fe71d722fb2f74263))
* **github-actions:** bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.39.1 to 9.39.2 ([#420](https://github.com/sondresjolyst/garge-app/issues/420)) ([c105d70](https://github.com/sondresjolyst/garge-app/commit/c105d70b297a6d96067b6e7c222230d8e374ef1d))
* **npm:** bump `@tailwindcss/postcss` from 4.3.2 to 4.3.3 ([#428](https://github.com/sondresjolyst/garge-app/issues/428)) ([ffe5ad8](https://github.com/sondresjolyst/garge-app/commit/ffe5ad8a00d3e046e24d0352082b07bcf23eebb2))
* **npm:** bump `@types/node` from 26.1.0 to 26.1.1 ([#417](https://github.com/sondresjolyst/garge-app/issues/417)) ([322436f](https://github.com/sondresjolyst/garge-app/commit/322436f1ec0ea8fb0e0f7a7714bd372177882336))
* **npm:** bump `apexcharts` from 5.16.0 to 6.3.0 ([#427](https://github.com/sondresjolyst/garge-app/issues/427)) ([3b8399d](https://github.com/sondresjolyst/garge-app/commit/3b8399d463bddaa0d3b332578e998f7e55e2f87f))
* **npm:** bump `next` from 16.2.10 to 16.2.12 ([#425](https://github.com/sondresjolyst/garge-app/issues/425)) ([3dad415](https://github.com/sondresjolyst/garge-app/commit/3dad4158b95a2caf7c1e86d12e1665ac48f7e42a))
* **npm:** bump `postcss` from 8.5.16 to 8.5.20 ([#424](https://github.com/sondresjolyst/garge-app/issues/424)) ([4cf877e](https://github.com/sondresjolyst/garge-app/commit/4cf877ee20ae280d9c70d88fef1c54a9b6bac078))
* **npm:** bump `tailwindcss` from 4.3.2 to 4.3.3 ([#419](https://github.com/sondresjolyst/garge-app/issues/419)) ([30aee67](https://github.com/sondresjolyst/garge-app/commit/30aee6757d7440e7882fc822cddbfd6005828253))

## [1.19.2](https://github.com/sondresjolyst/garge-app/compare/v1.19.1...v1.19.2) (2026-07-20)


### Dependencies

* bump `@eslint/eslintrc` from 3.3.5 to 3.3.6 ([#411](https://github.com/sondresjolyst/garge-app/issues/411)) ([d54cf71](https://github.com/sondresjolyst/garge-app/commit/d54cf71c705fedc3776f0bc21da8aac71adae098))
* bump `@tailwindcss/postcss` from 4.3.1 to 4.3.2 ([#405](https://github.com/sondresjolyst/garge-app/issues/405)) ([7f5eb3e](https://github.com/sondresjolyst/garge-app/commit/7f5eb3ed997122ac8e1e8236d4fe7ce93b79681b))
* bump `@types/node` from 25.9.3 to 26.0.1 ([#399](https://github.com/sondresjolyst/garge-app/issues/399)) ([f2e1589](https://github.com/sondresjolyst/garge-app/commit/f2e15899d28cbd1133a771f5b5dba192b5fcd520))
* bump `@types/node` from 26.0.1 to 26.1.0 ([#406](https://github.com/sondresjolyst/garge-app/issues/406)) ([98d36e7](https://github.com/sondresjolyst/garge-app/commit/98d36e738e89a27267b0e2d5f581a466ec89f3f0))
* bump `@vitejs/plugin-react` from 6.0.2 to 6.0.3 ([#400](https://github.com/sondresjolyst/garge-app/issues/400)) ([6705b24](https://github.com/sondresjolyst/garge-app/commit/6705b24b9773fb21c52fd1074df07514f700b422))
* bump `apexcharts` from 5.14.0 to 5.15.2 ([#397](https://github.com/sondresjolyst/garge-app/issues/397)) ([c8a960a](https://github.com/sondresjolyst/garge-app/commit/c8a960a3f1011d2db15bd98c26e6fa1100c926e0))
* bump `apexcharts` from 5.15.2 to 5.16.0 ([#409](https://github.com/sondresjolyst/garge-app/issues/409)) ([31e7323](https://github.com/sondresjolyst/garge-app/commit/31e7323f0f659cf9b5f2f5b40d082bb5eb19e661))
* bump `axios` from 1.18.0 to 1.18.1 ([#398](https://github.com/sondresjolyst/garge-app/issues/398)) ([d899926](https://github.com/sondresjolyst/garge-app/commit/d899926d6fbf81378b34ea7fdc4933ef72b6f41e))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.3 to 9.38.4 ([#395](https://github.com/sondresjolyst/garge-app/issues/395)) ([d8dccee](https://github.com/sondresjolyst/garge-app/commit/d8dccee7d934c71e529fba60a1eb84315a82f015))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.4 to 9.39.1 ([#403](https://github.com/sondresjolyst/garge-app/issues/403)) ([ab0a6cc](https://github.com/sondresjolyst/garge-app/commit/ab0a6cc621e1d815ef97a7be0db7499172472378))
* bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.38.3 to 9.38.4 ([#396](https://github.com/sondresjolyst/garge-app/issues/396)) ([0eda845](https://github.com/sondresjolyst/garge-app/commit/0eda845484bd9b9db64714deea08fcd31633f3e1))
* bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.38.4 to 9.39.1 ([#404](https://github.com/sondresjolyst/garge-app/issues/404)) ([ee37400](https://github.com/sondresjolyst/garge-app/commit/ee374005b07c74f20f327eb9fd5290644a5a660d))
* bump `eslint-config-next` from 16.2.9 to 16.2.10 ([#413](https://github.com/sondresjolyst/garge-app/issues/413)) ([cbd7b15](https://github.com/sondresjolyst/garge-app/commit/cbd7b152ea9f8ca7c6f986065a6475cacae6ada8))
* bump `eslint` from 10.5.0 to 10.6.0 ([#407](https://github.com/sondresjolyst/garge-app/issues/407)) ([c404424](https://github.com/sondresjolyst/garge-app/commit/c404424ca5ecda30370fe3d52b9ab1caed0dd11e))
* bump `eslint` from 10.6.0 to 10.7.0 ([#410](https://github.com/sondresjolyst/garge-app/issues/410)) ([55cf67a](https://github.com/sondresjolyst/garge-app/commit/55cf67a868a49d300dcae1aa6e96d797b7515e8e))
* bump `next` from 16.2.9 to 16.2.10 ([#414](https://github.com/sondresjolyst/garge-app/issues/414)) ([061d89f](https://github.com/sondresjolyst/garge-app/commit/061d89f08194f8f029f93d707779559a821695c1))
* bump `postcss` from 8.5.15 to 8.5.16 ([#401](https://github.com/sondresjolyst/garge-app/issues/401)) ([b2c0899](https://github.com/sondresjolyst/garge-app/commit/b2c0899c1d4a41c345d9c5bef1170ae18164821b))
* bump `vitest` from 4.1.9 to 4.1.10 ([#412](https://github.com/sondresjolyst/garge-app/issues/412)) ([744b038](https://github.com/sondresjolyst/garge-app/commit/744b03815e07129235cdc27271f4870a9c08b31f))

## [1.19.1](https://github.com/sondresjolyst/garge-app/compare/v1.19.0...v1.19.1) (2026-06-29)


### Bug Fixes

* make chart toolbar visible on dark UI ([#393](https://github.com/sondresjolyst/garge-app/issues/393)) ([f163b95](https://github.com/sondresjolyst/garge-app/commit/f163b9505139097d0d2d8082e6aa1c91d7696266))

## [1.19.0](https://github.com/sondresjolyst/garge-app/compare/v1.18.3...v1.19.0) (2026-06-29)


### Features

* color voltage readings by configurable thresholds ([#392](https://github.com/sondresjolyst/garge-app/issues/392)) ([7ce4c9f](https://github.com/sondresjolyst/garge-app/commit/7ce4c9f3974155d3d4a06b9af60cb8d54db01dd5))


### Dependencies

* bump `actions/checkout` from 6.0.3 to 7.0.0 ([#384](https://github.com/sondresjolyst/garge-app/issues/384)) ([226921f](https://github.com/sondresjolyst/garge-app/commit/226921f7cd41aa7d8bf05b02d3f42dab7ba98d48))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.2 to 9.38.3 ([#385](https://github.com/sondresjolyst/garge-app/issues/385)) ([2632d34](https://github.com/sondresjolyst/garge-app/commit/2632d34eed7878e3d7eb8e4689aac371d94f5a6c))
* bump `equinor/ops-actions/.github/workflows/release-please-manifest.yml` from 9.38.2 to 9.38.3 ([#383](https://github.com/sondresjolyst/garge-app/issues/383)) ([84392d6](https://github.com/sondresjolyst/garge-app/commit/84392d60dc334fd3e7e15fe100ca005b4b7df644))
* bump `eslint-config-next` from 16.2.7 to 16.2.9 ([#390](https://github.com/sondresjolyst/garge-app/issues/390)) ([a662e35](https://github.com/sondresjolyst/garge-app/commit/a662e351afcbab592546adbaaa275f2fdfd029f1))
* bump `react-apexcharts` from 2.1.0 to 2.1.1 ([#386](https://github.com/sondresjolyst/garge-app/issues/386)) ([9e70458](https://github.com/sondresjolyst/garge-app/commit/9e704581c4d967ba85209dc29b1b3d8543b845d9))
* bump `vitest` from 4.1.8 to 4.1.9 ([#389](https://github.com/sondresjolyst/garge-app/issues/389)) ([adbee88](https://github.com/sondresjolyst/garge-app/commit/adbee88eae258126d7b049098338a66bcd7b3ac0))

## [1.18.3](https://github.com/sondresjolyst/garge-app/compare/v1.18.2...v1.18.3) (2026-06-22)


### Dependencies

* bump `@types/node` from 25.8.0 to 25.9.1 ([#355](https://github.com/sondresjolyst/garge-app/issues/355)) ([4802d68](https://github.com/sondresjolyst/garge-app/commit/4802d68d59d73384d83ee3bb8a448c648a54f2b1))
* bump `@types/node` from 25.9.1 to 25.9.3 ([#373](https://github.com/sondresjolyst/garge-app/issues/373)) ([f42ca36](https://github.com/sondresjolyst/garge-app/commit/f42ca36445756810906d49dcf77908bff7b6715c))
* bump `@types/react` from 19.2.14 to 19.2.15 ([#353](https://github.com/sondresjolyst/garge-app/issues/353)) ([d1b774b](https://github.com/sondresjolyst/garge-app/commit/d1b774b66bc8996e8d01e738b39ca2024d5e88a9))
* bump `@types/react` from 19.2.15 to 19.2.17 ([#376](https://github.com/sondresjolyst/garge-app/issues/376)) ([174f45c](https://github.com/sondresjolyst/garge-app/commit/174f45c8183ae307c02a6c60fa3a0186fe0ae537))
* bump `actions/checkout` from 6.0.2 to 6.0.3 ([#363](https://github.com/sondresjolyst/garge-app/issues/363)) ([525540e](https://github.com/sondresjolyst/garge-app/commit/525540e09097f7b640d2de18f03daa2a9f6b95d6))
* bump `apexcharts` from 5.12.0 to 5.13.0 ([#351](https://github.com/sondresjolyst/garge-app/issues/351)) ([7e5d4ad](https://github.com/sondresjolyst/garge-app/commit/7e5d4ada1be9e689c9056daa2dafb182ead1d6d6))
* bump `apexcharts` from 5.13.0 to 5.14.0 ([#365](https://github.com/sondresjolyst/garge-app/issues/365)) ([c014502](https://github.com/sondresjolyst/garge-app/commit/c0145029d77b48c4580f55f830ea2cedfd2f0fd5))
* bump `axios` from 1.16.1 to 1.17.0 ([#367](https://github.com/sondresjolyst/garge-app/issues/367)) ([b4bb59b](https://github.com/sondresjolyst/garge-app/commit/b4bb59b6bb3476b9bfbe02577a23727892153cd8))
* bump `axios` from 1.17.0 to 1.18.0 ([#372](https://github.com/sondresjolyst/garge-app/issues/372)) ([4bff21b](https://github.com/sondresjolyst/garge-app/commit/4bff21b551814293905d88e5aa0a3c8cf6badc82))
* bump `date-fns` from 4.1.0 to 4.3.0 ([#352](https://github.com/sondresjolyst/garge-app/issues/352)) ([1ee8daf](https://github.com/sondresjolyst/garge-app/commit/1ee8daf6aa53c378751c51c1207fbf8f4aa0ba59))
* bump `date-fns` from 4.3.0 to 4.4.0 ([#358](https://github.com/sondresjolyst/garge-app/issues/358)) ([83d892f](https://github.com/sondresjolyst/garge-app/commit/83d892f6cbc0a2bbd09bf969de5850e9bf15893d))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.0 to 9.38.1 ([#357](https://github.com/sondresjolyst/garge-app/issues/357)) ([0beb7e2](https://github.com/sondresjolyst/garge-app/commit/0beb7e295dbfa92ad202bdc5d803e1926ae8f50a))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.1 to 9.38.2 ([#362](https://github.com/sondresjolyst/garge-app/issues/362)) ([f61b9b7](https://github.com/sondresjolyst/garge-app/commit/f61b9b78af8649e790706a8b981054a0df4712f7))
* bump `equinor/ops-actions/.github/workflows/release-please.yml` from 9.38.0 to 9.38.1 ([#356](https://github.com/sondresjolyst/garge-app/issues/356)) ([2f99a3f](https://github.com/sondresjolyst/garge-app/commit/2f99a3fdfefe55875043e8db89d73f14de7ccfeb))
* bump `equinor/ops-actions/.github/workflows/release-please.yml` from 9.38.1 to 9.38.2 ([#361](https://github.com/sondresjolyst/garge-app/issues/361)) ([a69a941](https://github.com/sondresjolyst/garge-app/commit/a69a94121c7efe89609d8b990c7d932963e1f6e5))
* bump `eslint-config-next` from 16.2.6 to 16.2.7 ([#364](https://github.com/sondresjolyst/garge-app/issues/364)) ([c04046c](https://github.com/sondresjolyst/garge-app/commit/c04046c87fdd531e62aca7157b88e8dae408945e))
* bump `eslint` from 10.4.0 to 10.4.1 ([#359](https://github.com/sondresjolyst/garge-app/issues/359)) ([d23dc09](https://github.com/sondresjolyst/garge-app/commit/d23dc09a98e09c953c689541519f92bbf1049438))
* bump `eslint` from 10.4.1 to 10.5.0 ([#375](https://github.com/sondresjolyst/garge-app/issues/375)) ([da2d2c4](https://github.com/sondresjolyst/garge-app/commit/da2d2c4ad53c0ff2375cf28b7535288f4e6719dd))
* bump `js-cookie` from 3.0.7 to 3.0.8 ([#360](https://github.com/sondresjolyst/garge-app/issues/360)) ([5a90c8c](https://github.com/sondresjolyst/garge-app/commit/5a90c8ce014dff5beb40bff9b5d4623cacafd075))
* bump `next` from 16.2.6 to 16.2.9 ([#374](https://github.com/sondresjolyst/garge-app/issues/374)) ([8d3e074](https://github.com/sondresjolyst/garge-app/commit/8d3e0740aae23075fca6c388a36304c73fe3e3ba))
* bump `react-dom` from 19.2.6 to 19.2.7 ([#368](https://github.com/sondresjolyst/garge-app/issues/368)) ([fd9e540](https://github.com/sondresjolyst/garge-app/commit/fd9e540417e432f0c7095b7ab7c28408195b6b65))
* bump `undici` from 7.25.0 to 7.28.0 ([#371](https://github.com/sondresjolyst/garge-app/issues/371)) ([a0a9a84](https://github.com/sondresjolyst/garge-app/commit/a0a9a843d12271ecd5eaea046234ddd210795d67))
* bump `vite` from 8.0.10 to 8.0.16 ([#369](https://github.com/sondresjolyst/garge-app/issues/369)) ([fc39967](https://github.com/sondresjolyst/garge-app/commit/fc39967a827ec9d9a7c5ab7d3aa76647047a3a43))
* bump `vitest` from 4.1.6 to 4.1.7 ([#354](https://github.com/sondresjolyst/garge-app/issues/354)) ([ad6cfaa](https://github.com/sondresjolyst/garge-app/commit/ad6cfaad2dc289764fa9c2accd77b81c1c9e62ab))
* bump `vitest` from 4.1.7 to 4.1.8 ([#366](https://github.com/sondresjolyst/garge-app/issues/366)) ([1702dcd](https://github.com/sondresjolyst/garge-app/commit/1702dcd2125c28be79d3fe56c57a4cc8956f82b5))
* bump the npm_and_yarn group across 1 directory with 3 updates ([#370](https://github.com/sondresjolyst/garge-app/issues/370)) ([05e40c9](https://github.com/sondresjolyst/garge-app/commit/05e40c9065b9f0ddb00e7ecfaba31bb4dfd7b32c))

## [1.18.2](https://github.com/sondresjolyst/garge-app/compare/garge-app-v1.18.1...garge-app-v1.18.2) (2026-06-21)


### Dependencies

* bump `@types/node` from 25.8.0 to 25.9.1 ([#355](https://github.com/sondresjolyst/garge-app/issues/355)) ([4802d68](https://github.com/sondresjolyst/garge-app/commit/4802d68d59d73384d83ee3bb8a448c648a54f2b1))
* bump `@types/node` from 25.9.1 to 25.9.3 ([#373](https://github.com/sondresjolyst/garge-app/issues/373)) ([f42ca36](https://github.com/sondresjolyst/garge-app/commit/f42ca36445756810906d49dcf77908bff7b6715c))
* bump `@types/react` from 19.2.14 to 19.2.15 ([#353](https://github.com/sondresjolyst/garge-app/issues/353)) ([d1b774b](https://github.com/sondresjolyst/garge-app/commit/d1b774b66bc8996e8d01e738b39ca2024d5e88a9))
* bump `@types/react` from 19.2.15 to 19.2.17 ([#376](https://github.com/sondresjolyst/garge-app/issues/376)) ([174f45c](https://github.com/sondresjolyst/garge-app/commit/174f45c8183ae307c02a6c60fa3a0186fe0ae537))
* bump `actions/checkout` from 6.0.2 to 6.0.3 ([#363](https://github.com/sondresjolyst/garge-app/issues/363)) ([525540e](https://github.com/sondresjolyst/garge-app/commit/525540e09097f7b640d2de18f03daa2a9f6b95d6))
* bump `apexcharts` from 5.12.0 to 5.13.0 ([#351](https://github.com/sondresjolyst/garge-app/issues/351)) ([7e5d4ad](https://github.com/sondresjolyst/garge-app/commit/7e5d4ada1be9e689c9056daa2dafb182ead1d6d6))
* bump `apexcharts` from 5.13.0 to 5.14.0 ([#365](https://github.com/sondresjolyst/garge-app/issues/365)) ([c014502](https://github.com/sondresjolyst/garge-app/commit/c0145029d77b48c4580f55f830ea2cedfd2f0fd5))
* bump `axios` from 1.16.1 to 1.17.0 ([#367](https://github.com/sondresjolyst/garge-app/issues/367)) ([b4bb59b](https://github.com/sondresjolyst/garge-app/commit/b4bb59b6bb3476b9bfbe02577a23727892153cd8))
* bump `axios` from 1.17.0 to 1.18.0 ([#372](https://github.com/sondresjolyst/garge-app/issues/372)) ([4bff21b](https://github.com/sondresjolyst/garge-app/commit/4bff21b551814293905d88e5aa0a3c8cf6badc82))
* bump `date-fns` from 4.1.0 to 4.3.0 ([#352](https://github.com/sondresjolyst/garge-app/issues/352)) ([1ee8daf](https://github.com/sondresjolyst/garge-app/commit/1ee8daf6aa53c378751c51c1207fbf8f4aa0ba59))
* bump `date-fns` from 4.3.0 to 4.4.0 ([#358](https://github.com/sondresjolyst/garge-app/issues/358)) ([83d892f](https://github.com/sondresjolyst/garge-app/commit/83d892f6cbc0a2bbd09bf969de5850e9bf15893d))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.0 to 9.38.1 ([#357](https://github.com/sondresjolyst/garge-app/issues/357)) ([0beb7e2](https://github.com/sondresjolyst/garge-app/commit/0beb7e295dbfa92ad202bdc5d803e1926ae8f50a))
* bump `equinor/ops-actions/.github/workflows/docker.yml` from 9.38.1 to 9.38.2 ([#362](https://github.com/sondresjolyst/garge-app/issues/362)) ([f61b9b7](https://github.com/sondresjolyst/garge-app/commit/f61b9b78af8649e790706a8b981054a0df4712f7))
* bump `equinor/ops-actions/.github/workflows/release-please.yml` from 9.38.0 to 9.38.1 ([#356](https://github.com/sondresjolyst/garge-app/issues/356)) ([2f99a3f](https://github.com/sondresjolyst/garge-app/commit/2f99a3fdfefe55875043e8db89d73f14de7ccfeb))
* bump `equinor/ops-actions/.github/workflows/release-please.yml` from 9.38.1 to 9.38.2 ([#361](https://github.com/sondresjolyst/garge-app/issues/361)) ([a69a941](https://github.com/sondresjolyst/garge-app/commit/a69a94121c7efe89609d8b990c7d932963e1f6e5))
* bump `eslint-config-next` from 16.2.6 to 16.2.7 ([#364](https://github.com/sondresjolyst/garge-app/issues/364)) ([c04046c](https://github.com/sondresjolyst/garge-app/commit/c04046c87fdd531e62aca7157b88e8dae408945e))
* bump `eslint` from 10.4.0 to 10.4.1 ([#359](https://github.com/sondresjolyst/garge-app/issues/359)) ([d23dc09](https://github.com/sondresjolyst/garge-app/commit/d23dc09a98e09c953c689541519f92bbf1049438))
* bump `eslint` from 10.4.1 to 10.5.0 ([#375](https://github.com/sondresjolyst/garge-app/issues/375)) ([da2d2c4](https://github.com/sondresjolyst/garge-app/commit/da2d2c4ad53c0ff2375cf28b7535288f4e6719dd))
* bump `js-cookie` from 3.0.7 to 3.0.8 ([#360](https://github.com/sondresjolyst/garge-app/issues/360)) ([5a90c8c](https://github.com/sondresjolyst/garge-app/commit/5a90c8ce014dff5beb40bff9b5d4623cacafd075))
* bump `next` from 16.2.6 to 16.2.9 ([#374](https://github.com/sondresjolyst/garge-app/issues/374)) ([8d3e074](https://github.com/sondresjolyst/garge-app/commit/8d3e0740aae23075fca6c388a36304c73fe3e3ba))
* bump `react-dom` from 19.2.6 to 19.2.7 ([#368](https://github.com/sondresjolyst/garge-app/issues/368)) ([fd9e540](https://github.com/sondresjolyst/garge-app/commit/fd9e540417e432f0c7095b7ab7c28408195b6b65))
* bump `undici` from 7.25.0 to 7.28.0 ([#371](https://github.com/sondresjolyst/garge-app/issues/371)) ([a0a9a84](https://github.com/sondresjolyst/garge-app/commit/a0a9a843d12271ecd5eaea046234ddd210795d67))
* bump `vite` from 8.0.10 to 8.0.16 ([#369](https://github.com/sondresjolyst/garge-app/issues/369)) ([fc39967](https://github.com/sondresjolyst/garge-app/commit/fc39967a827ec9d9a7c5ab7d3aa76647047a3a43))
* bump `vitest` from 4.1.6 to 4.1.7 ([#354](https://github.com/sondresjolyst/garge-app/issues/354)) ([ad6cfaa](https://github.com/sondresjolyst/garge-app/commit/ad6cfaad2dc289764fa9c2accd77b81c1c9e62ab))
* bump `vitest` from 4.1.7 to 4.1.8 ([#366](https://github.com/sondresjolyst/garge-app/issues/366)) ([1702dcd](https://github.com/sondresjolyst/garge-app/commit/1702dcd2125c28be79d3fe56c57a4cc8956f82b5))
* bump the npm_and_yarn group across 1 directory with 3 updates ([#370](https://github.com/sondresjolyst/garge-app/issues/370)) ([05e40c9](https://github.com/sondresjolyst/garge-app/commit/05e40c9065b9f0ddb00e7ecfaba31bb4dfd7b32c))

## [1.18.1](https://github.com/sondresjolyst/garge-app/compare/v1.18.0...v1.18.1) (2026-05-25)


### Bug Fixes

* **app:** ship device-rename fix and shared-UI refactor ([#348](https://github.com/sondresjolyst/garge-app/issues/348)) ([e6f7636](https://github.com/sondresjolyst/garge-app/commit/e6f7636ec014bee22dfc9e89b0f46dbb8f8de88e))

## [1.18.0](https://github.com/sondresjolyst/garge-app/compare/v1.17.0...v1.18.0) (2026-05-23)


### Features

* add a Show deleted toggle to the admin user list ([#333](https://github.com/sondresjolyst/garge-app/issues/333)) ([9884e17](https://github.com/sondresjolyst/garge-app/commit/9884e172ded35e10b28e68c32333082f82a4415d))
* data-retention opt-out toggle + cancel/downgrade retention notice ([#324](https://github.com/sondresjolyst/garge-app/issues/324)) ([4847704](https://github.com/sondresjolyst/garge-app/commit/484770401d4dd40a63c093eb360630f4056ca4d8))
* device sharing UI (sensors + sockets, Read/Edit) ([#334](https://github.com/sondresjolyst/garge-app/issues/334)) ([020e2a7](https://github.com/sondresjolyst/garge-app/commit/020e2a7971bb47b335323481b76b78550d9803e8))
* drive claim eligibility from the backend capacity endpoint ([#331](https://github.com/sondresjolyst/garge-app/issues/331)) ([a97f75b](https://github.com/sondresjolyst/garge-app/commit/a97f75bbc3f5374461d6248cd8aa812f6d4d3548))
* show sensor capacity (X of Y used) in profile ([#329](https://github.com/sondresjolyst/garge-app/issues/329)) ([339cc04](https://github.com/sondresjolyst/garge-app/commit/339cc04ec183cf6720b9119894574df29fb15ce4))
* suspended-sensor UI - locked state + on/off toggle ([#323](https://github.com/sondresjolyst/garge-app/issues/323)) ([0dd44c0](https://github.com/sondresjolyst/garge-app/commit/0dd44c0e7ec59f525ac97ebcf05e6bd6bd16514b))


### Bug Fixes

* **deps:** patch uuid and postcss security advisories ([#337](https://github.com/sondresjolyst/garge-app/issues/337)) ([e729abd](https://github.com/sondresjolyst/garge-app/commit/e729abd6ab2901328c80f376442eb40ddf3c8159))
* use 'capacity' not 'plan' in suspension copy ([#328](https://github.com/sondresjolyst/garge-app/issues/328)) ([ec08df4](https://github.com/sondresjolyst/garge-app/commit/ec08df4f2b203ed88ff488c701ebce6ebaa2ba46))
* use shared ToggleSwitch for admin Show deleted control ([#338](https://github.com/sondresjolyst/garge-app/issues/338)) ([4d036ac](https://github.com/sondresjolyst/garge-app/commit/4d036ac8be27050f8e32019a95bdfc6659b158f5))

## [1.17.0](https://github.com/sondresjolyst/garge-app/compare/v1.16.0...v1.17.0) (2026-05-20)


### Features

* deterministic sort for automation rules ([#299](https://github.com/sondresjolyst/garge-app/issues/299)) ([e44fd70](https://github.com/sondresjolyst/garge-app/commit/e44fd7002dfaa206e677953b1ecdca30f980e12f))
* gate claim UI by subscription status before submit ([#317](https://github.com/sondresjolyst/garge-app/issues/317)) ([28b5d75](https://github.com/sondresjolyst/garge-app/commit/28b5d75fc1a3b60455cefe63909de5a596e4b328))


### Bug Fixes

* lift cart FAB and hide nav when cart drawer open ([#298](https://github.com/sondresjolyst/garge-app/issues/298)) ([929b176](https://github.com/sondresjolyst/garge-app/commit/929b1762ef9bdfc89b74f40da6a719e2f8054dd9))
* make offline alert toggle reflect this device only ([#300](https://github.com/sondresjolyst/garge-app/issues/300)) ([fb4a6fc](https://github.com/sondresjolyst/garge-app/commit/fb4a6fc5fba03a881be3fa843f2e7829d1cf4595))
* prevent description text from collapsing on profile page rows ([#301](https://github.com/sondresjolyst/garge-app/issues/301)) ([294aa77](https://github.com/sondresjolyst/garge-app/commit/294aa773de4e45c78e999ea431d1e470225ff55d))
* resolve subscription on billing return by id ([#321](https://github.com/sondresjolyst/garge-app/issues/321)) ([0968346](https://github.com/sondresjolyst/garge-app/commit/096834658b58c856c4c3a51486b526aa36f71840))
* surface backend message when claim is forbidden ([#314](https://github.com/sondresjolyst/garge-app/issues/314)) ([eaf2a6e](https://github.com/sondresjolyst/garge-app/commit/eaf2a6ee455ac71958f8e4434f1903827a8bcf37))
* surface backend validation errors on register ([#313](https://github.com/sondresjolyst/garge-app/issues/313)) ([dbdf14b](https://github.com/sondresjolyst/garge-app/commit/dbdf14b11000379db091b25ebf69bf438d286917))

## [1.16.0](https://github.com/sondresjolyst/garge-app/compare/v1.15.0...v1.16.0) (2026-05-19)


### Features

* trust API gross price and fix current-hour slot picker ([#295](https://github.com/sondresjolyst/garge-app/issues/295)) ([a378d8a](https://github.com/sondresjolyst/garge-app/commit/a378d8a8219e1934c9d51e2a7aacc54567aad078))

## [1.15.0](https://github.com/sondresjolyst/garge-app/compare/v1.14.2...v1.15.0) (2026-05-17)


### Features

* **admin:** bulk reanalyze battery health from admin page ([#285](https://github.com/sondresjolyst/garge-app/issues/285)) ([c3c3892](https://github.com/sondresjolyst/garge-app/commit/c3c38920c71fa02ea2ce292b308d11a6cc5ffb79))


### Bug Fixes

* **battery-ui:** rename resting voltage rows to 3d / 90d, show difference ([#286](https://github.com/sondresjolyst/garge-app/issues/286)) ([1bb5d80](https://github.com/sondresjolyst/garge-app/commit/1bb5d80cf9adb1d5cca6abb6ea4e2dc116f92ebb))

## [1.14.2](https://github.com/sondresjolyst/garge-app/compare/v1.14.1...v1.14.2) (2026-05-17)


### Bug Fixes

* **battery-ui:** handle null weekly decline (cycle-anchored slope) ([#282](https://github.com/sondresjolyst/garge-app/issues/282)) ([1227290](https://github.com/sondresjolyst/garge-app/commit/1227290b2eabd5de831ece5e87f5cc68f3e9ec1a))
* **battery-ui:** handle null weekly decline (cycle-anchored slope) (#… ([aee2149](https://github.com/sondresjolyst/garge-app/commit/aee2149f5e3bc79b28a53080db0e3ed3538e8927))

## [1.14.1](https://github.com/sondresjolyst/garge-app/compare/v1.14.0...v1.14.1) (2026-05-17)


### Bug Fixes

* **battery-ui:** clarify resting voltage tooltip ([#279](https://github.com/sondresjolyst/garge-app/issues/279)) ([e6609a4](https://github.com/sondresjolyst/garge-app/commit/e6609a4612f12973ee7fe224044bda90e4ce693a))

## [1.14.0](https://github.com/sondresjolyst/garge-app/compare/v1.13.1...v1.14.0) (2026-05-16)


### Features

* **battery:** consume server-side health analyzer fields + add calibration ([#274](https://github.com/sondresjolyst/garge-app/issues/274)) ([f4345ed](https://github.com/sondresjolyst/garge-app/commit/f4345ed9884ba4ee456259e79b0bfc9ef3c36b86))
* **shop:** item images with shared photo uploader/service ([#269](https://github.com/sondresjolyst/garge-app/issues/269)) ([d1bb4e6](https://github.com/sondresjolyst/garge-app/commit/d1bb4e69d5c6b7649d11982c9222893670efce30))
* **shop:** markdown descriptions with sanitized renderer + admin editor ([#271](https://github.com/sondresjolyst/garge-app/issues/271)) ([7b601d6](https://github.com/sondresjolyst/garge-app/commit/7b601d68e0b594c3692bf21d789e4ca672c881b8))
* **shop:** multi-item cart with single Vipps checkout ([#268](https://github.com/sondresjolyst/garge-app/issues/268)) ([8d2eeb7](https://github.com/sondresjolyst/garge-app/commit/8d2eeb7369cd866578682038350520624406265e))


### Bug Fixes

* **shop:** hide empty Subscription plans section, add overall empty state ([#270](https://github.com/sondresjolyst/garge-app/issues/270)) ([f055465](https://github.com/sondresjolyst/garge-app/commit/f055465979de60d711881d797c8c5a59b31b6d0d))

## [1.13.1](https://github.com/sondresjolyst/garge-app/compare/v1.13.0...v1.13.1) (2026-05-10)


### Bug Fixes

* **csp:** allow wss:// to api host for SignalR ([#251](https://github.com/sondresjolyst/garge-app/issues/251)) ([#252](https://github.com/sondresjolyst/garge-app/issues/252)) ([4feba65](https://github.com/sondresjolyst/garge-app/commit/4feba652b6dcfbc3bb96770d8625d9ce4d666cbe))

## [1.13.0](https://github.com/sondresjolyst/garge-app/compare/v1.12.1...v1.13.0) (2026-05-10)


### Features

* /admin/subscriptions page with invoice drilldown ([#240](https://github.com/sondresjolyst/garge-app/issues/240)) ([a4ea3df](https://github.com/sondresjolyst/garge-app/commit/a4ea3dfab257878e56dc08b2a8cf7106249e3e5e))
* admin can download invoices from /admin/orders ([#234](https://github.com/sondresjolyst/garge-app/issues/234)) ([38f6a3d](https://github.com/sondresjolyst/garge-app/commit/38f6a3d4916db54f73217f79da87b5bf655b7d14))
* admin can refund paid orders, capture relabeled to Charge & ship ([#243](https://github.com/sondresjolyst/garge-app/issues/243)) ([d0147a4](https://github.com/sondresjolyst/garge-app/commit/d0147a4f92a8767ee19f6d8bc21e79b4471f668a))
* drop checkout shipping form and surface address in admin orders ([#232](https://github.com/sondresjolyst/garge-app/issues/232)) ([daad48f](https://github.com/sondresjolyst/garge-app/commit/daad48f1d4502faad098eebcc23156ff4b1be70b))
* grey out AddOn plans when user has no active core subscription ([#238](https://github.com/sondresjolyst/garge-app/issues/238)) ([b852a9b](https://github.com/sondresjolyst/garge-app/commit/b852a9b9242d46029dbf052fb2fe05b313004090))
* live / test toggle for admin commerce stats ([#237](https://github.com/sondresjolyst/garge-app/issues/237)) ([ea1d20e](https://github.com/sondresjolyst/garge-app/commit/ea1d20ef571c8c3b426ceeeaed572e4b4b235f74))
* render order + subscription stats on /admin landing ([#235](https://github.com/sondresjolyst/garge-app/issues/235)) ([3022a06](https://github.com/sondresjolyst/garge-app/commit/3022a065ab9f5f8a71c1ba1436bb5e3728ff6213))
* shop and billing pages for Vipps payments ([#231](https://github.com/sondresjolyst/garge-app/issues/231)) ([29f4934](https://github.com/sondresjolyst/garge-app/commit/29f4934dff257ccabd4c5a9ce2b4b095ca425c1a))


### Bug Fixes

* **admin:** fetch role list from api instead of hardcoding ([#247](https://github.com/sondresjolyst/garge-app/issues/247)) ([68b59df](https://github.com/sondresjolyst/garge-app/commit/68b59dfcb690b3aca8d855e3ff3b2f5e9477305c))
* defensive optional chaining on admin stats ([#236](https://github.com/sondresjolyst/garge-app/issues/236)) ([d96aee1](https://github.com/sondresjolyst/garge-app/commit/d96aee10b54e5fb20768500dd663d1fd0d16c9ef))
* drop phone hint, show error only on invalid input ([#233](https://github.com/sondresjolyst/garge-app/issues/233)) ([8478d55](https://github.com/sondresjolyst/garge-app/commit/8478d55c04124a074ed1554ef5c6407deb169f6e))
* **security+gdpr:** security audit + GDPR compliance pass ([#244](https://github.com/sondresjolyst/garge-app/issues/244)) ([0f48a88](https://github.com/sondresjolyst/garge-app/commit/0f48a88ab8801ad1ad7d3c994e5c79601a78928c))
* **signalr:** strip trailing /api from hub URL ([#249](https://github.com/sondresjolyst/garge-app/issues/249)) ([3bb902d](https://github.com/sondresjolyst/garge-app/commit/3bb902df957f88556bd1bd0a3b2fe2adae0ff8d4))

## [1.12.1](https://github.com/sondresjolyst/garge-app/compare/v1.12.0...v1.12.1) (2026-05-03)


### Bug Fixes

* make push notification toggle per-device ([#220](https://github.com/sondresjolyst/garge-app/issues/220)) ([ad5ddbd](https://github.com/sondresjolyst/garge-app/commit/ad5ddbd7700fdabe58659fcdd26c339681a0bcfb))
* prevent notification toggle from shrinking on mobile ([#221](https://github.com/sondresjolyst/garge-app/issues/221)) ([222a5f6](https://github.com/sondresjolyst/garge-app/commit/222a5f64ac623968af58f7ac0c7e17afcb3274fd))

## [1.12.0](https://github.com/sondresjolyst/garge-app/compare/v1.11.0...v1.12.0) (2026-05-03)


### Features

* add Brevo email stats section to admin page ([#212](https://github.com/sondresjolyst/garge-app/issues/212)) ([b44c037](https://github.com/sondresjolyst/garge-app/commit/b44c0379169505c05c17c78a5a1ba6d5e744979f))
* add cookie banner toggle to admin site settings ([#216](https://github.com/sondresjolyst/garge-app/issues/216)) ([1e11894](https://github.com/sondresjolyst/garge-app/commit/1e11894b4c0d6c77aa08675e856ab6c14b11c3bf))
* add PWA push notifications with service worker and profile UI ([#214](https://github.com/sondresjolyst/garge-app/issues/214)) ([7d3b7d5](https://github.com/sondresjolyst/garge-app/commit/7d3b7d5e2ab153679ec603f0ef4074df7f51991d))
* declutter profile page with device sub-pages ([#215](https://github.com/sondresjolyst/garge-app/issues/215)) ([c96f0ae](https://github.com/sondresjolyst/garge-app/commit/c96f0ae97129426d7259cf058ce56bcabc488b6e))
* persist device sort/filter and remove automations subtitle ([#210](https://github.com/sondresjolyst/garge-app/issues/210)) ([8c134b0](https://github.com/sondresjolyst/garge-app/commit/8c134b0e038953d837b51264c13cf0c53b2f1f78))
* UX and GDPR improvements ([#213](https://github.com/sondresjolyst/garge-app/issues/213)) ([4091667](https://github.com/sondresjolyst/garge-app/commit/4091667e4cb12212a5b42019dd07536c21ac47a0))
* UX improvements across dashboard, automations, admin, and profile ([#211](https://github.com/sondresjolyst/garge-app/issues/211)) ([94ac76f](https://github.com/sondresjolyst/garge-app/commit/94ac76ff562dcce4baab50d9e8e9ee11ce6aaa0f))


### Bug Fixes

* use standalone output to reduce inotify watchers in k8s ([#217](https://github.com/sondresjolyst/garge-app/issues/217)) ([38ca579](https://github.com/sondresjolyst/garge-app/commit/38ca579b2cfff66edb1f5073db68f11f34e9bb35))

## [1.11.0](https://github.com/sondresjolyst/garge-app/compare/v1.10.0...v1.11.0) (2026-05-02)


### Features

* add Vitest unit tests and Playwright E2E tests ([#208](https://github.com/sondresjolyst/garge-app/issues/208)) ([7e1fcfe](https://github.com/sondresjolyst/garge-app/commit/7e1fcfe8473a7bbe30f6e771db53bbe92cdb5195))
* design refresh — fonts, animations, scroll reveals ([#201](https://github.com/sondresjolyst/garge-app/issues/201)) ([f8cf7f5](https://github.com/sondresjolyst/garge-app/commit/f8cf7f58818045757965f85d0167aeacc321efe3))
* redesign automations and electricity pages ([#203](https://github.com/sondresjolyst/garge-app/issues/203)) ([b5d1f76](https://github.com/sondresjolyst/garge-app/commit/b5d1f7635b6a87c4a980b3a945b610acf24a14ec))


### Bug Fixes

* exclude vitest and playwright configs from Next.js typecheck ([c07c360](https://github.com/sondresjolyst/garge-app/commit/c07c36068909f857dfd528fdc5d00e7f3d34beb0))
* replace all any types with proper TypeScript types ([#200](https://github.com/sondresjolyst/garge-app/issues/200)) ([4c75c84](https://github.com/sondresjolyst/garge-app/commit/4c75c841a163f513a5519ebdef4429c2a3300539))
* replace native datetime-local input with DatePicker and fix dark theme time list ([#204](https://github.com/sondresjolyst/garge-app/issues/204)) ([cdb7207](https://github.com/sondresjolyst/garge-app/commit/cdb720748bb73d0b8bfd1a5f3eef5c399257cb71))
* resolve security advisory GHSA-7gff-xmf6-56c5 ([#205](https://github.com/sondresjolyst/garge-app/issues/205)) ([20430d7](https://github.com/sondresjolyst/garge-app/commit/20430d76736e243ed364dd9ca986ed2332934c5a))

## [1.10.0](https://github.com/sondresjolyst/garge-app/compare/v1.9.0...v1.10.0) (2026-04-29)


### Features

* GDPR compliance improvements ([#194](https://github.com/sondresjolyst/garge-app/issues/194)) ([55d5f2e](https://github.com/sondresjolyst/garge-app/commit/55d5f2eafe24a75295435cc16552bfb29dddaf8b))

## [1.9.0](https://github.com/sondresjolyst/garge-app/compare/v1.8.2...v1.9.0) (2026-04-27)


### Features

* add activities to sensor sidebar ([#191](https://github.com/sondresjolyst/garge-app/issues/191)) ([5bc3b18](https://github.com/sondresjolyst/garge-app/commit/5bc3b18779920c02d88c3a92c172a4af37a66876))
* admin page, activities section, and session roles ([#189](https://github.com/sondresjolyst/garge-app/issues/189)) ([b4108f5](https://github.com/sondresjolyst/garge-app/commit/b4108f505844f78297f2837f62a71316376ef4a7))
* **sensor:** photo upload for device drawer ([#190](https://github.com/sondresjolyst/garge-app/issues/190)) ([c2cdfe7](https://github.com/sondresjolyst/garge-app/commit/c2cdfe76dff71ad2232f80eb5ba62e3cbdea9066))

## [1.8.2](https://github.com/sondresjolyst/garge-app/compare/v1.8.1...v1.8.2) (2026-04-19)


### Bug Fixes

* **electricity:** filter monthly chart to first-of-month entries only ([#178](https://github.com/sondresjolyst/garge-app/issues/178)) ([8de5167](https://github.com/sondresjolyst/garge-app/commit/8de516738b1717c3e4962954389c41e5e4a711d5))

## [1.8.1](https://github.com/sondresjolyst/garge-app/compare/v1.8.0...v1.8.1) (2026-04-18)


### Bug Fixes

* add missing error message on registrer ([#175](https://github.com/sondresjolyst/garge-app/issues/175)) ([#176](https://github.com/sondresjolyst/garge-app/issues/176)) ([4a85338](https://github.com/sondresjolyst/garge-app/commit/4a853386489a3c2e4b921fd36c69cc13a9d186c7))

## [1.8.0](https://github.com/sondresjolyst/garge-app/compare/v1.7.0...v1.8.0) (2026-04-18)


### Features

* **automations:** show custom name for sockets, fallback to default name ([#173](https://github.com/sondresjolyst/garge-app/issues/173)) ([a1165e3](https://github.com/sondresjolyst/garge-app/commit/a1165e37635aae7631730d918a7b441d7824d197))

## [1.7.0](https://github.com/sondresjolyst/garge-app/compare/v1.6.1...v1.7.0) (2026-04-14)


### Features

* **automations:** timed auto-off UI ([#164](https://github.com/sondresjolyst/garge-app/issues/164)) ([c0dd4dc](https://github.com/sondresjolyst/garge-app/commit/c0dd4dc5bcc7546ef7426fdef70f18bcbce26578))
* electricity price conditions in automations UI and kr/kWh chart ([#163](https://github.com/sondresjolyst/garge-app/issues/163)) ([cb94c31](https://github.com/sondresjolyst/garge-app/commit/cb94c31da7c130497af5feb4409fd206cb48ca56))
* electricity stats, toast notifications, button locking ([#166](https://github.com/sondresjolyst/garge-app/issues/166)) ([ed16e17](https://github.com/sondresjolyst/garge-app/commit/ed16e17cfe1306506ad4383472fc87d8a6525a5b))


### Bug Fixes

* add char counter to drawer rename input ([#168](https://github.com/sondresjolyst/garge-app/issues/168)) ([6ed532b](https://github.com/sondresjolyst/garge-app/commit/6ed532b60b96a7f9304297ce727b54f41cd20d57))
* **electricity:** mobile-friendly chart with line on small screens ([#165](https://github.com/sondresjolyst/garge-app/issues/165)) ([9ef9298](https://github.com/sondresjolyst/garge-app/commit/9ef9298c47bd40597b11f4a592a02e2806f623ba))
* humidity 1 decimal, rename char counter, unified timeline tooltip ([#167](https://github.com/sondresjolyst/garge-app/issues/167)) ([709e375](https://github.com/sondresjolyst/garge-app/commit/709e375b36e3ddc979cbef80cc4e979335e44b43))

## [1.6.1](https://github.com/sondresjolyst/garge-app/compare/v1.6.0...v1.6.1) (2026-04-13)


### Bug Fixes

* prevent spam URL indexing via middleware refactor ([#159](https://github.com/sondresjolyst/garge-app/issues/159)) ([8c54eae](https://github.com/sondresjolyst/garge-app/commit/8c54eae7ee52ccb1ec1b7df692afbb1a7c6d6b63))
* use 14d window for stale sensor check instead of 1d data window ([0635d1f](https://github.com/sondresjolyst/garge-app/commit/0635d1fbdfffed3a7120c41fc3e409ea3a735270))

## [1.6.0](https://github.com/sondresjolyst/garge-app/compare/v1.5.0...v1.6.0) (2026-04-11)


### Features

* add footer ([#20](https://github.com/sondresjolyst/garge-app/issues/20)) ([8f772a8](https://github.com/sondresjolyst/garge-app/commit/8f772a8714281394b93fba3546bea143f406bad4))
* add socket support and update endpoints to match new api ([#41](https://github.com/sondresjolyst/garge-app/issues/41)) ([f134237](https://github.com/sondresjolyst/garge-app/commit/f134237019d6e85a342632d30aa099436f5ddd09))
* add vat for NO ([#12](https://github.com/sondresjolyst/garge-app/issues/12)) ([0396c08](https://github.com/sondresjolyst/garge-app/commit/0396c0857a71e5b04048a54fbf3a369e793c97c8))
* automations ([#74](https://github.com/sondresjolyst/garge-app/issues/74)) ([68e121e](https://github.com/sondresjolyst/garge-app/commit/68e121ef8aae4378c7cb982339815045ba985b07))
* claim sensor and set custom name ([#50](https://github.com/sondresjolyst/garge-app/issues/50)) ([9b0d080](https://github.com/sondresjolyst/garge-app/commit/9b0d080e25135b9863d9a1dcaef12d6660cafc4f))
* default date range to 7 days ([b9a671d](https://github.com/sondresjolyst/garge-app/commit/b9a671d131a6652e0529e32a5c2d3e510ac3319c))
* Electricity page ([228b5a1](https://github.com/sondresjolyst/garge-app/commit/228b5a1b85ccc1b16165410389288236d38a862a))
* email verification ([#13](https://github.com/sondresjolyst/garge-app/issues/13)) ([b7aaed2](https://github.com/sondresjolyst/garge-app/commit/b7aaed251fac73543d42031aac7dfa8b1a0b8f6d))
* **groups:** vehicle grouping with setup wizard ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **groups:** vehicle grouping with setup wizard ([#140](https://github.com/sondresjolyst/garge-app/issues/140)) ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* homepage text and garge images ([#54](https://github.com/sondresjolyst/garge-app/issues/54)) ([6b52ee9](https://github.com/sondresjolyst/garge-app/commit/6b52ee91539482740102f1e66f953c17ec3444ff))
* **legal:** add contact, terms of service, privacy policy and cookie policy pages ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* login and register ([ffcce0b](https://github.com/sondresjolyst/garge-app/commit/ffcce0b437b6268a958b70a0c9709f57bf33529c))
* login, profile and layout ([e30da5b](https://github.com/sondresjolyst/garge-app/commit/e30da5b7cd6fcc645319c75071dd5b4e5a8976f1))
* **nav:** remove sensors and sockets pages, simplify nav to 3 items ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **nav:** replace sidebar with floating bottom navigation pill ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* paging ([#52](https://github.com/sondresjolyst/garge-app/issues/52)) ([b50e507](https://github.com/sondresjolyst/garge-app/commit/b50e5075df1fc506192ee5312c6fcd68bca5602f))
* PWA ([#19](https://github.com/sondresjolyst/garge-app/issues/19)) ([389ddc2](https://github.com/sondresjolyst/garge-app/commit/389ddc20a03ee83faee6284a53cdb92babf0ae43))
* redirect to login page when cookie is expired ([#49](https://github.com/sondresjolyst/garge-app/issues/49)) ([763e0e6](https://github.com/sondresjolyst/garge-app/commit/763e0e6a5461716a5497a1e1ddf80ced9901e348))
* refresh token ([#48](https://github.com/sondresjolyst/garge-app/issues/48)) ([a3a9d4f](https://github.com/sondresjolyst/garge-app/commit/a3a9d4fd8acbd6249e2cb2b44603a99f519e8212))
* reset password ([#45](https://github.com/sondresjolyst/garge-app/issues/45)) ([d131217](https://github.com/sondresjolyst/garge-app/commit/d1312173a5e93d967b8a5066b3aea64572d7e0ef))
* sensors ([1482a6e](https://github.com/sondresjolyst/garge-app/commit/1482a6e19e7ab75344975b32c7b42ad96e220df0))
* **sensors:** replace battery health badge with icon tooltip showing status and last charged date ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* show battery health badge and last charged date on sensors page ([#113](https://github.com/sondresjolyst/garge-app/issues/113)) ([3e557c4](https://github.com/sondresjolyst/garge-app/commit/3e557c4b9d89464cd4498e695eca4a7e2f3da2a7))
* show localtime on electricity page instead of UTC ([6b2d5eb](https://github.com/sondresjolyst/garge-app/commit/6b2d5eb37832036668173e2998edc5671eb7fd58))
* socket self-claim, profile add-device for sockets, JWT cleanup ([#151](https://github.com/sondresjolyst/garge-app/issues/151)) ([a5d662d](https://github.com/sondresjolyst/garge-app/commit/a5d662dc87a8de943051e1afc2f333352d2d42c9))
* UX improvements batch ([#141](https://github.com/sondresjolyst/garge-app/issues/141)) ([6ce1745](https://github.com/sondresjolyst/garge-app/commit/6ce17459da39b36b6e50027e6dff28bce541b5da))


### Bug Fixes

* **auth:** redirect to devices page after login instead of profile ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **auth:** use unoptimized responsive icon on login, register and reset-password ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **deps:** bump next in the npm_and_yarn group across 1 directory ([#91](https://github.com/sondresjolyst/garge-app/issues/91)) ([1961374](https://github.com/sondresjolyst/garge-app/commit/1961374242974c9ac4b8cc9b00a111d1ec4bdeca))
* fetch battery health via voltage sensor name, remove battery sensor references ([b0680db](https://github.com/sondresjolyst/garge-app/commit/b0680db6d7250c7907579e44a38f41b7f6f8cece))
* fetch battery health via voltage sensor name, remove battery sensor references ([7af92cb](https://github.com/sondresjolyst/garge-app/commit/7af92cb451c0a1726cf70b3aeac70c0a996c2781))
* log battery health fetch errors instead of silently dropping them ([#116](https://github.com/sondresjolyst/garge-app/issues/116)) ([4670c3f](https://github.com/sondresjolyst/garge-app/commit/4670c3ff4970c9c72a3beac935734e557695aa90))
* refresh serveside component after login ([11be74a](https://github.com/sondresjolyst/garge-app/commit/11be74afe00b3e08789d0002a3b9babd5d59d77a))
* sensor request loop ([bac6b6f](https://github.com/sondresjolyst/garge-app/commit/bac6b6fd50a6278a7c6e9dab198101dc6295950b))
* sidebar redirecting not working after login ([a077138](https://github.com/sondresjolyst/garge-app/commit/a07713897b6c0d5271c8483408488354746d62ac))
* sidebar redirecting not working after login ([#79](https://github.com/sondresjolyst/garge-app/issues/79)) ([015565c](https://github.com/sondresjolyst/garge-app/commit/015565c35c425ebd3db8039ed762c3efb9237105))
* **ui:** mobile polish, inactive devices, and UX improvements ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **ui:** remove unoptimized from navbar-sized icons to prevent oversizing ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* update date filtering logic in ElectricityPage to handle timezone correctly ([7462b32](https://github.com/sondresjolyst/garge-app/commit/7462b321394ea32f406d20d1deefc8fa5ca1dc80))
* use 14d window for stale sensor check instead of 1d data window ([a5d662d](https://github.com/sondresjolyst/garge-app/commit/a5d662dc87a8de943051e1afc2f333352d2d42c9))
* use result.error.issues instead of deprecated .errors (Zod v4) ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* use result.error.issues instead of deprecated .errors (Zod v4) ([#137](https://github.com/sondresjolyst/garge-app/issues/137)) ([5b66c77](https://github.com/sondresjolyst/garge-app/commit/5b66c77fe34f706f1514dc1fb3b2547363c3f333))


### Performance Improvements

* sensor data performance improvements ([#126](https://github.com/sondresjolyst/garge-app/issues/126)) ([592e281](https://github.com/sondresjolyst/garge-app/commit/592e281ca7e9aa528daecbf814d8dd2a752b130a))

## [1.5.0](https://github.com/sondresjolyst/garge-app/compare/v1.4.2...v1.5.0) (2026-04-10)


### Features

* **groups:** vehicle grouping with setup wizard ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **groups:** vehicle grouping with setup wizard ([#140](https://github.com/sondresjolyst/garge-app/issues/140)) ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **legal:** add contact, terms of service, privacy policy and cookie policy pages ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **nav:** remove sensors and sockets pages, simplify nav to 3 items ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **nav:** replace sidebar with floating bottom navigation pill ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **sensors:** replace battery health badge with icon tooltip showing status and last charged date ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* UX improvements batch ([#141](https://github.com/sondresjolyst/garge-app/issues/141)) ([6ce1745](https://github.com/sondresjolyst/garge-app/commit/6ce17459da39b36b6e50027e6dff28bce541b5da))


### Bug Fixes

* **auth:** redirect to devices page after login instead of profile ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **auth:** use unoptimized responsive icon on login, register and reset-password ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **ui:** mobile polish, inactive devices, and UX improvements ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* **ui:** remove unoptimized from navbar-sized icons to prevent oversizing ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))
* use result.error.issues instead of deprecated .errors (Zod v4) ([7a02781](https://github.com/sondresjolyst/garge-app/commit/7a027816100aa61cc0fb09b4a4c46a6da734b7da))

## [1.4.2](https://github.com/sondresjolyst/garge-app/compare/v1.4.1...v1.4.2) (2026-04-08)


### Bug Fixes

* use result.error.issues instead of deprecated .errors (Zod v4) ([#137](https://github.com/sondresjolyst/garge-app/issues/137)) ([5b66c77](https://github.com/sondresjolyst/garge-app/commit/5b66c77fe34f706f1514dc1fb3b2547363c3f333))

## [1.4.1](https://github.com/sondresjolyst/garge-app/compare/v1.4.0...v1.4.1) (2026-04-08)


### Bug Fixes

* fetch battery health via voltage sensor name, remove battery sensor references ([b0680db](https://github.com/sondresjolyst/garge-app/commit/b0680db6d7250c7907579e44a38f41b7f6f8cece))
* fetch battery health via voltage sensor name, remove battery sensor references ([7af92cb](https://github.com/sondresjolyst/garge-app/commit/7af92cb451c0a1726cf70b3aeac70c0a996c2781))

## [1.4.0](https://github.com/sondresjolyst/garge-app/compare/v1.3.1...v1.4.0) (2026-04-06)


### Features

* default date range to 7 days ([b9a671d](https://github.com/sondresjolyst/garge-app/commit/b9a671d131a6652e0529e32a5c2d3e510ac3319c))


### Bug Fixes

* update date filtering logic in ElectricityPage to handle timezone correctly ([7462b32](https://github.com/sondresjolyst/garge-app/commit/7462b321394ea32f406d20d1deefc8fa5ca1dc80))


### Performance Improvements

* sensor data performance improvements ([#126](https://github.com/sondresjolyst/garge-app/issues/126)) ([592e281](https://github.com/sondresjolyst/garge-app/commit/592e281ca7e9aa528daecbf814d8dd2a752b130a))

## [1.3.1](https://github.com/sondresjolyst/garge-app/compare/v1.3.0...v1.3.1) (2026-03-27)


### Bug Fixes

* log battery health fetch errors instead of silently dropping them ([#116](https://github.com/sondresjolyst/garge-app/issues/116)) ([4670c3f](https://github.com/sondresjolyst/garge-app/commit/4670c3ff4970c9c72a3beac935734e557695aa90))

## [1.3.0](https://github.com/sondresjolyst/garge-app/compare/v1.2.2...v1.3.0) (2026-03-26)


### Features

* show battery health badge and last charged date on sensors page ([#113](https://github.com/sondresjolyst/garge-app/issues/113)) ([3e557c4](https://github.com/sondresjolyst/garge-app/commit/3e557c4b9d89464cd4498e695eca4a7e2f3da2a7))

## [1.2.2](https://github.com/sondresjolyst/garge-app/compare/v1.2.1...v1.2.2) (2025-12-12)


### Bug Fixes

* **deps:** bump next in the npm_and_yarn group across 1 directory ([#91](https://github.com/sondresjolyst/garge-app/issues/91)) ([1961374](https://github.com/sondresjolyst/garge-app/commit/1961374242974c9ac4b8cc9b00a111d1ec4bdeca))

## [1.2.1](https://github.com/sondresjolyst/garge-app/compare/v1.2.0...v1.2.1) (2025-08-10)


### Bug Fixes

* sidebar redirecting not working after login ([#79](https://github.com/sondresjolyst/garge-app/issues/79)) ([015565c](https://github.com/sondresjolyst/garge-app/commit/015565c35c425ebd3db8039ed762c3efb9237105))

## [1.2.0](https://github.com/sondresjolyst/garge-app/compare/v1.1.0...v1.2.0) (2025-08-10)


### Features

* automations ([#74](https://github.com/sondresjolyst/garge-app/issues/74)) ([68e121e](https://github.com/sondresjolyst/garge-app/commit/68e121ef8aae4378c7cb982339815045ba985b07))

## [1.1.0](https://github.com/sondresjolyst/garge-app/compare/v1.0.0...v1.1.0) (2025-07-21)


### Features

* add socket support and update endpoints to match new api ([#41](https://github.com/sondresjolyst/garge-app/issues/41)) ([f134237](https://github.com/sondresjolyst/garge-app/commit/f134237019d6e85a342632d30aa099436f5ddd09))
* claim sensor and set custom name ([#50](https://github.com/sondresjolyst/garge-app/issues/50)) ([9b0d080](https://github.com/sondresjolyst/garge-app/commit/9b0d080e25135b9863d9a1dcaef12d6660cafc4f))
* homepage text and garge images ([#54](https://github.com/sondresjolyst/garge-app/issues/54)) ([6b52ee9](https://github.com/sondresjolyst/garge-app/commit/6b52ee91539482740102f1e66f953c17ec3444ff))
* paging ([#52](https://github.com/sondresjolyst/garge-app/issues/52)) ([b50e507](https://github.com/sondresjolyst/garge-app/commit/b50e5075df1fc506192ee5312c6fcd68bca5602f))
* redirect to login page when cookie is expired ([#49](https://github.com/sondresjolyst/garge-app/issues/49)) ([763e0e6](https://github.com/sondresjolyst/garge-app/commit/763e0e6a5461716a5497a1e1ddf80ced9901e348))
* refresh token ([#48](https://github.com/sondresjolyst/garge-app/issues/48)) ([a3a9d4f](https://github.com/sondresjolyst/garge-app/commit/a3a9d4fd8acbd6249e2cb2b44603a99f519e8212))
* reset password ([#45](https://github.com/sondresjolyst/garge-app/issues/45)) ([d131217](https://github.com/sondresjolyst/garge-app/commit/d1312173a5e93d967b8a5066b3aea64572d7e0ef))

## 1.0.0 (2025-03-25)


### Features

* add footer ([#20](https://github.com/sondresjolyst/garge-app/issues/20)) ([8f772a8](https://github.com/sondresjolyst/garge-app/commit/8f772a8714281394b93fba3546bea143f406bad4))
* add vat for NO ([#12](https://github.com/sondresjolyst/garge-app/issues/12)) ([0396c08](https://github.com/sondresjolyst/garge-app/commit/0396c0857a71e5b04048a54fbf3a369e793c97c8))
* Electricity page ([228b5a1](https://github.com/sondresjolyst/garge-app/commit/228b5a1b85ccc1b16165410389288236d38a862a))
* email verification ([#13](https://github.com/sondresjolyst/garge-app/issues/13)) ([b7aaed2](https://github.com/sondresjolyst/garge-app/commit/b7aaed251fac73543d42031aac7dfa8b1a0b8f6d))
* login and register ([ffcce0b](https://github.com/sondresjolyst/garge-app/commit/ffcce0b437b6268a958b70a0c9709f57bf33529c))
* login, profile and layout ([e30da5b](https://github.com/sondresjolyst/garge-app/commit/e30da5b7cd6fcc645319c75071dd5b4e5a8976f1))
* PWA ([#19](https://github.com/sondresjolyst/garge-app/issues/19)) ([389ddc2](https://github.com/sondresjolyst/garge-app/commit/389ddc20a03ee83faee6284a53cdb92babf0ae43))
* sensors ([1482a6e](https://github.com/sondresjolyst/garge-app/commit/1482a6e19e7ab75344975b32c7b42ad96e220df0))


### Bug Fixes

* sensor request loop ([bac6b6f](https://github.com/sondresjolyst/garge-app/commit/bac6b6fd50a6278a7c6e9dab198101dc6295950b))

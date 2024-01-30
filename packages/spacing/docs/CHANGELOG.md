#### 6.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 5.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 5.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 4.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 3.2.1 (16 Jun 2023)
* Change: PureComponent to Function Component.

#### 3.2.0 (5 Nov 2021)
* Add: guard for custom properties so they don't inherit.

#### 3.1.0 (6 August 2021)
* Add: custom property interfaces to size values. Following the pattern `--cmds-interface-spacing-<size>` this is intended for use in media queries where we need to override a size at a specific screen size.

#### 3.0.0 (20 January 2020)
* Change: Replace all spacing values with shorter names with implied size. `between`, `top`, `bottom`, `left`, `right`, `inside`, `vertical`, `horizontal`.

#### 2.2.0 (21 Nov 2019)
* Add: single sided inside spacing values. `topSize`, `rightSize`, `leftSize`, `bottomSize`, these values will replace the others going forward. There will be a priority set based on how specific the property is set. Single side -> both directions -> all directions.
* Add: console.warn for soon to be deprecated type/size values.

#### 2.1.2 (13 Nov 2019)
* Change: make types optional for type/size so we can use the new props.

#### 2.1.0 (16 Oct 2019)
* Change: Restore interface for v1.0.0 as bridging solution to phase it out.

#### 2.0.0 (4 Sep 2019)
* Change: Replace properties with with `outsideSize`, `insideVerticalSize`, `insideHorizontalSize`, and `childrenSize` properties.

#### 1.3.0 (21 Aug 2019)
* Add: the ability to conditionally apply spacing with size 'none'

#### 1.2.1 (20 Aug 2019)
* Fix: Add missing types.

#### 1.2.0 (18 Jan 2019)
* Change: Rewrite component in Typescript with Type definitions.

#### 1.0.0
* 🎉 Initial Release

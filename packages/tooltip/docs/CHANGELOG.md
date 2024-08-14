#### 15.0.0 (14 Aug 2024)
* Change: connect tooltip popover box-shadows to `--cmds-g-shadow-level-popup`.

#### 14.0.0 (30 Jan 2024)
* Update: Grey text colours `#717a8a` and `#8e9aad` to `#64748d`.

#### 13.0.1 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 13.0.0 (15 Dec 2023)
* Update: Link colour from `#428cf4` to `#1a6ee4`.

#### 12.0.0 (13 Oct 2023)
* Update: Primary text colour from `#434d5d` to `#2a2941`.

#### 11.0.1 (10 Aug 2023)
* Fix: Update source order of TooltipControlled to render button first, then tooltip popover bubble.

#### 11.0.0 (16 Dec 2022)
* Change: Externalise `@solar/react-tooltip` dependency.

#### 10.0.0 (8 Dec 2022)
* Change: Update internals to use Solar (universal component library).
* Change: Rewrite component in Typescript with Type definitions.
* Remove: `version` property.

#### 9.0.0 (26 Aug 2022)
* Remove: `offsetArrow` property from TooltipPopover. This is now deprecated. Available `arrowPosition` values should provide sufficient options, or the position of the component should be adjusted in the implementation.

#### 8.0.0 (24 Aug 2022)
* Remove: `offsetArrow` property from Tooltip. This is now deprecated. Use `offset` to offset the entire tooltip to position the arrow where needed.
* Change: Update TooltipPopover `div` to `span` to avoid invalid HTML structure when used in elements such as buttons.

#### 7.0.0 (26 Apr 2022)
* Change: Swap `top-left` and `top-right`, and `bottom-left` and `bottom-right` styling, as these property descriptions were incorrectly reversed.
* Fix: Incorrectly applied `offsetArrow` on `top-center` and `bottom-center` Tooltip positions.

#### 6.5.3 (22 Mar 2022)
* Fix: Make `position` property optional.

#### 6.5.0 (16 Mar 2022)
* Add: `position` property to TooltipControlled to specify position of tooltip relative to trigger.
* Add: `offset` property to TooltipControlled. Works the same way Tooltip does.
* Add: Viewport detection to TooltipControlled to point tooltip in opposite direction when there is no space.

#### 6.4.3 (18 Jan 2022)
* Add: ReactClickOutside as a dependency to package file.

#### 6.4.0 (11 Nov 2021)
* Add: `TooltipControlled` component to better suit the use cases where a tooltip is click-based and needs to detect if there's enough room above/below to show it.

#### 6.3.1 (9 Jul 2021)
* Remove: Animation delay on `infotip` appearance.

#### 6.3.0 (22 Jun 2021)
* Add: export `Position` type to aid developers with position type information.
 
#### 6.2.0 (20 Apr 2021)
* Add: `version` prop to manage visual breaking changes.

#### 6.1.0 (29 Mar 2021)
* Add: `isTriggerFocusableElement`. Should be used if the `tooltipTrigger` contains a button or other focusable element, and will allow the tooltip to appear only when that element is focused.

#### 6.0.0 (26 Mar 2021)
* Add: `textAlign` prop to TooltipPopover child component.
* Change: Default text alignment of `type="infotip"` to be left aligned, to match default `type="tooltip"`. The `textAlign` prop remains optional.
* Change: `width` property to be a string type, for both Tooltip and TooltipPopover. Can accept pixels, rem, viewport units, and `auto`.

#### 5.4.1 (22 Mar 2021)

-   Fix: the styling issue for the arrowPosition, `right-middle` for TooltipPopover.

#### 5.4.0 (10 Mar 2021)

-   Add: `textAlign` prop to align the text inside the tooltip. At the moment, if `textAlign` is not provided, `tooltip` will be aligned to left but `infotip` will be aligned to center.

#### 5.3.0 (6 Feb 2021)

-   Add: Ability to add `width="auto"` to allow the tooltip bubble to grow to the width required for a single line of text.

#### 5.2.0 (14 Jan 2021)

-   Change: Update timing of delay and animation for infotip to be faster.

#### 5.1.1 (13 Oct 2020)

-   Fix: Make `infotip` type available to `TooltipPopover`.
-   Fix: Make `offset` and `offsetArrow` available to positions `top-center` and `bottom-center`.

#### 5.1.0 (26 Aug 2020)

-   Add: New `type` prop with `tooltip` (default) and `infotip` options.

#### 5.0.1 (19 Aug 2020)

-   Fix: Move Dependencies with CSS into peer dependencies.

#### 5.0.0 (18 Aug 2020)

-   Remove: `children` prop. This is now deprecated. Use `tooltipSlot` and `tooltipTriggerSlot` instead.
-   Change: Make `tooltipSlot` and `tooltipTriggerSlot` required.
-   Change: Rename `cssControlled` to `isCssControlled`.

#### 4.4.0 (11 Aug 2020)

-   Add: `tooltipSlot` and `tooltipTriggerSlot` to supply contents for the tooltip bubble and its trigger, instead of relying on the structure of child elements. The usage of `children` will be deprecated in an upcoming major version.

#### 4.3.0 (15 Jul 2020)

-   Add: Exportable `TooltipPopover` component as a standalone for the tooltip bubble. Used so that tooltip trigger and positioning can be controlled independently.

#### 4.2.0 (8 Jul 2020)

-   Add: CSS Custom properties.

#### 4.1.0 (10 Mar 2020)

-   Add: qaOverride prop, this prop is designed to make it easier when replacing older UI and maintaining the same qa hook instead of only having the auto generated one.

#### 4.0.2 (30 Jan 2020)

-   Fix: `pointer-events` for icons used as tooltip trigger, where the hover state didn’t work in Safari and IE11.

#### 4.0.1 (28 Jan 2020)

-   Fix: Assume `cssControlled={false}` when `isActive={true}`.

#### 4.0.0 (19 Nov 2019)

-   Change: Remove `className` prop.

#### 3.1.0 (2 Oct 2019)

-   Add: `offsetArrow` property to offset arrow when needed.
-   Add: `offset` support for `left-middle` and `right-middle` positions.

#### 3.0.5 (21 Jun 2019)

-   Fix: rem function in CSS.

#### 3.0.4 (20 Jun 2019)

-   Fix: CSS that fails to compile correctly on CMDS website.

#### 3.0.0 (18 Jan 2019)

-   Change: Rewrite component in Typescript with Type definitions.

#### 2.2.4 (15 Jan 2018)

-   Fix: Apply conditional for `tabIndex` based on `cssControlled` property.

#### 2.2.3 (14 Jan 2018)

-   Fix: Component re-render styles on prop change.

#### 2.2.2 (21 Dec 2018)

-   Fix: Refactor component.

#### 2.2.0 (13 Dec 2018)

-   Update: Add `offset` property to offset Tooltip for smaller tooltip triggers.

#### 2.1.0 (12 Dec 2018)

-   Update: `id` property to be required.

#### 2.0.0 (27 Feb 2018)

-   Add new `isInline` prop to signal whether component is inline or not.
-   Change wrapping element to `dfn`.
-   Update documentation to clarify correct usage of component to avoid invalid HTML markup.

#### 1.0.0 (22 Feb 2018)

-   Bump to major version.

#### 0.2.0 (6 Feb 2018)

-   🎉 Initial Release

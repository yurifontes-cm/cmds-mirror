#### 23.7.1 (14 Aug 2024)
* Update: internal dependency.

#### 23.7.0 (14 Aug 2024)
* Add `cmds-open-from-top` and `cmds-open-from-bottom` animations for inline dialogs and menus.

#### 23.6.0 (13 Aug 2024)
* Update: `css-internal` package.

#### 23.5.0 (23 Jul 2024)
* Update: `css-internal` package.

#### 23.4.0 (22 Jul 2024)
* Update: `css-internal` package.

#### 23.3.0 (22 Jul 2024)
* Update: `css-internal` package.

#### 23.2.1 (10 Jul 2024)
* Fix: Remove `overflow: hidden` on file input markup so hover state is visible.

#### 23.2.0 (10 Jul 2024)
* Update: `a` element to use `--cmds-g-color-link` global custom prop.

#### 23.1.0 (28 Mar 2024)
* Add: `indeterminate` checkbox styling to css global checkbox markup.

#### 23.0.0 (20 Mar 2024)
* Change: File input markup to be able to report the file you uploaded.

#### 22.0.1 (6 Feb 2024)
* Change: `cmds-typography-small` and `cmds-typography-mini` font stack from Open Sans to Helvetica Neue, as Open Sans should only be used for headings.

#### 22.0.0 (30 Jan 2024)
* Update: `css-internal` package.

#### 21.0.2 (16 Dec 2023)
* Fix: Restore missing `$cmds-g-color-blue-600` colour.

#### 21.0.1 (15 Dec 2023)
* Update: `css-internal` package.
* Update: Link colour of global component markup from `#428cf4` to `#1a6ee4`.
* Change: `cmds-typography-body` font stack from Open Sans to Helvetica Neue.

#### 20.0.0 (1 Nov 2023)
* Change: Font stack from Graphik to Open Sans and font weight from 500 to 600 in:
    * `.cmds-typography-title-xl`
    * `.cmds-typography-title-1`
    * `.cmds-typography-title-2`
    * `.cmds-typography-subtitle`
    * `.cmds-typography-body`
    * `.cmds-typography-small`
    * `.cmds-typography-mini`
* Change: Font weight for `cmds-g-button--primary` from medium to normal. This is to avoid incorrect font weight from updating the css-internal package and should not actually have any visual change.

#### 19.0.0 (12 Oct 2023)
* Update: `css-internal` package.
* Update: Primary text colour of global component markup from `#434d5d` to `#2a2941`.

#### 18.1.0 (19 Sep 2023)
* Add: vscode snippets for the library classes under `cmds-csslibrary.code-snippets`

#### 18.0.0 (18 Aug 2023)
* Add: Open up global component markup to theming with custom props.
* Change: Update colour of label for checkbox and radio.

#### 17.3.0 (8 Aug 2023)
* Add: `.cmds-g-link-button` global class for button element with link styling.
* Add: Global CSS custom properties to `.cmds-typography-` prefixed class names to allow theming.

#### 17.2.0 (29 Jun 2023)
* Change: Assign `--cmds-g-label-color` to `.cmds-label` class.

#### 17.1.0 (20 Feb 2023)
* Add: Global classes for common CMDS components (Input, Textarea, Select, Radio, Checkbox, Toggle, FileInput).

#### 17.0.0 (9 Dec 2022)
* Change: `.cmds-g-layout-grouping` classes now use the property `gap` instead of `margin-left` for more resilience when the UI is smaller and has to wrap.
* Add: `.cmds-g-layout-grouping--wrap` to make it easier to apply flex-wrap to groups.

#### 16.2.0 (28 Oct 2022)
* Add: Global classes for component shims. `cmds-g-button cmds-g-button--primary` and `cmds-g-button--secondary` as well as `cmds-g-icon` and `cmds-g-icon--size-` classes. For use in older `.aspx` and `.cshtml` pages without react.

#### 16.1.1 (25 Oct 2022)
* Fix: Defensive `!important` on `cmds-g-visuallyhidden` to ensure it is always correctly applied.

#### 16.1.0 (21 April 2022)
* Add: Focus classes that can be added `button` and `a` elements.

#### 16.0.0 (5 April 2022)
* Remove: IE-specific resets for `legend` element.

#### 15.1.4 (17 March 2022)
* Fix: `target-ios` which isn't used, potentially causes some problems with Avast

#### 15.1.0 (25 May 2021)
* Change: Revert `cmds-g-single-line-clamp` to use modern multi line clamp version.
* Add: `cmds-g-truncate` to truncate a single line of text with ellipsis method.

#### 15.0.0 (24 May 2021)
* Change: Single line clamp utility to use older ellipsis method rather than modern multi line clamp version.

#### 14.0.0 (9 Feb 2021)
* Remove: grid from core `Css-global` package.
* Add: separated `grid.scss` to the root.

#### 13.8.0 (30 Jan 2021)
* Add: output pixel based stylesheet for legacy monolith. Accessible via importing `@cmds/css-global/dist/cmds-pixels.css`

#### 13.7.0 (1 Dec 2020)
* Add: Handling for Safari button active states in the reset file.

#### 13.6.0 (5 Nov 2020)
* Add: Envelope style elevation utilities.

#### 13.5.0 (9 Oct 2020)
* Add: Envelope typography styles.

#### 13.4.1 (28 Sep 2020)
- Fix: named child of `cmds-g-reveal` correctly.

#### 13.4.0 (25 Sep 2020)
- Add: `cmds-g-reveal` Hide target element visually (opacity) by default, with the ability for a parent element to then show that element when hovered. Not intended for use outside of CMDS components.
- Add: `.cmds-font-graphik` as a class to wrap around any form element to give it a 500 weight, Graphik font style

#### 13.3.0 (10 Jul 2020)
- Add: Custom properties for all css-internal properties.

#### 13.2.3 (1 May 2020)

-   Fix: Fix the issue with NaNrem for Label margin-bottom.

#### 13.2.2 (1 Apr 2020)

-   Fix: Replace placeholder utilities with actual CSS.

#### 13.1.0 (1 Apr 2020)

-   Add: Line clamp utilities for single line and two lines.

#### 13.0.0 (16 Dec 2019)

-   Change: Exclude divs/spans from typographic styles to promote semantic HTML

#### 12.0.0 (11 Dec 2019)

-   Change: Remove colour and margins from `.cmds-title`

#### 11.0.0 (23 Oct 2019)

-   Update: Color of `a` element.

#### 10.4.0 (3 Sep 2019)

-   Add: Layout utilities
-   `.cmds-g-layout-vertical-center` - aligns vertically center (flex row)
-   `.cmds-g-layout-horizontal-center` - aligns horizontal center (flex row)
-   `.cmds-g-layout-pinned` - pins layout to either side
-   `.cmds-g-layout-grouping` - applies a grouping for related elements. We currently have 3 sizes - base, small, and tiny (`.cmds-g-layout-grouping--small`, `.cmds-g-layout-grouping--tiny`)
-   Container widths:
-   `.cmds-g-layout-contain-192`
-   `.cmds-g-layout-contain-232`
-   `.cmds-g-layout-contain-304`
-   `.cmds-g-layout-contain-480`
-   `.cmds-g-layout-contain-664`
-   `.cmds-g-layout-contain-768`
-   `.cmds-g-layout-contain-800`
-   `.cmds-g-layout-contain-896`
-   `.cmds-g-layout-contain-960`
-   `.cmds-g-layout-contain-1200`

#### 10.3.1 (8 Aug 2019)

-   Fix rem function missing from title font sizes.

#### 10.3.0 (8 Aug 2019)

-   Add new Envelop typography styles including size, weights and titles.
-   Move the old typography styles to legacy.

#### 10.2.0 (7 Aug 2019)

-   Remove the -ms-word-break as it does not behave well on IE11.

#### 9.0.2 (19 Mar 2019)

-   Change the break-word utility to work better with firefox.

#### 8.1.0 (4 Dec 2018)

-   Add spacing utilities `cmds-spacing--horizontal-only` and `cmds-spacing--vertical-only` to apply spacing to only one axis.

#### 7.8.0

-   Add `cmds-g-word-break` which allows us to hyphenated and break words in a cross browser compatible way

#### 7.7.0 (29 May 2018)

-   Add list styling (`cmds-list` and `cmds-numbered-list`).

#### 7.1.0 (26 Feb 2018)

-   Add style reset for `dfn`.

#### 7.0.0 (20 Feb 2018)

-   Update colour of `cmds-link--secondary` to `inherit`.

#### 6.4.0 (13 Feb 2018)

-   Add `cmds-spacing--inner` for base spacing size.
-   Add `cmds-spacing--outer` for base spacing size.

#### 6.3.0 (8 Feb 2018)

-   Add `cmds-link--secondary` class for secondary links.

#### 6.2.0 (2 Feb 2018)

-   Add `cmds-scale-x` scale animation.

#### 6.1.0 (25 Jan 2018)

-   Add utility class to make an element `display: block`.

#### 6.0.0 (22 Jan 2018)

-   Add option to vertically centre items in a grid with `cmds-grid--v-center`.
-   Add option to equally space items horizontally with `cmds-grid--h-space-between`.
-   Add option to equally centre grid items horizontally with `cmds-grid--h-center`.

#### 5.0.1 (19 Jan 2018)

-   Remove unneeded spacing classes.

#### 5.0.0 (19 Jan 2018)

-   Update grid gutters to apply vertical and horizontal gutters.

#### 4.0.0 (18 Jan 2018)

-   Add base link color.

#### 3.1.0 (18 Jan 2018)

-   Add horizontal spacing rule options with `cmds-grid--gutter--<size>`.

#### 3.0.0 (17 Jan 2018)

-   Remove `min-width` property from `l-container`.

#### 2.1.0 (15 Jan 2018)

-   Add option to justify items in a grid with `cmds-grid--space-between`.

#### 2.0.0 (22 Dec 2017)

-   Add ability to export `.scss` files.

#### 1.10.0 (14 Dec 2017)

-   Add `l-container` class.

#### 1.9.4 (14 Dec 2017)

-   Update grid to `debug: false` by default.

#### 1.9.3 (14 Dec 2017)

-   Update grid debugger.

#### 1.9.0 (12 Dec 2017)

-   Update docs with headings.

#### 1.6.3 (6 Dec 2017)

-   Add option to centre grid items with `cmds-grid--center`.

#### 1.6.2 (5 Dec 2017)

-   Update docs with layout examples.

#### 1.6.1 (4 Dec 2017)

-   Update `css-tokens` and `css-mixins` to `css-internal`.

#### 1.6.0 (4 Dec 2017)

-   Rename `css-core` to `css-global`.

#### 1.5.0 (1 Dec 2017)

-   Add grid system (`cmds-grid`).

#### 1.4.2 (30 Nov 2017)

-   Move animation variables out of `css-global`.

#### 1.4.1 (28 Nov 2017)

-   Bump `css-tokens` dependency version.

#### 1.4.0 (28 Nov 2017)

-   Set up compilation output.

#### 1.3.2 (28 Nov 2017)

-   Update mixins to placeholders.

#### 1.3.1 (28 Nov 2017)

-   Add mixin for fade animation.

#### 1.3.0 (28 Nov 2017)

-   Add `slightfade` animation.

#### 1.2.0 (28 Nov 2017)

-   Add typography styles.
-   Add print styles.

#### 1.1.0 (28 Nov 2017)

-   Add `cmds-label` class.

#### 1.0.2 (27 Nov 2017)

-   Update selector names with `cmds` namespace.

#### 1.0.1 (27 Nov 2017)

-   Add normalise/reset.
-   Add utility for visibility.

#### 1.0.0

-   🎉 Initial Release

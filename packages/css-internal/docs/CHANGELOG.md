#### 13.1.0 (13 May 2026)
* Add: `--cmds-g-color-opens` (`#60c775`), `--cmds-g-color-delivered` (`#ffd06b`), `--cmds-g-color-comparison-1` (`#cae1fc`), `--cmds-g-color-comparison-2` (`#96c4fa`) for data-viz palette.
* Add: `--cmds-g-color-syntax-text` (`#393a34`), `--cmds-g-color-syntax-comment` (`#008000`), `--cmds-g-color-syntax-markup-component` (`#2b91af`), `--cmds-g-color-syntax-attribute` (`#1443df`), `--cmds-g-color-syntax-css` (`#b85602`), `--cmds-g-color-syntax-css-attribute` (`#6f6f74`), `--cmds-g-color-syntax-js-class` (`#228076`) for code syntax highlighting.

#### 13.0.1 (26 Aug 2024)
* Fix: move `/` in font declarations to maximize compatibility with Sass.

#### 13.0.0 (26 Aug 2024)
* Remove: `rem()` function calls from css-internal to ensure we don't conflict with the new `rem()` function in CSS.

#### 12.11.0 (14 Aug 2024)
* Add: `$cmds-g-animation-reveal` to make it easier to apply the popup animation consistently.

#### 12.10.0 (14 Aug 2024)
* Add `$cmds-g-transition-reveal` for showing popups.

#### 12.9.0 (13 Aug 2024)
* Add: `--cmds-g-shadow-elevation-1: 0 2px 0 0 rgba(17,19,36, 0.05)`
* Add: `--cmds-g-shadow-elevation-2: 0 2px 4px rgba(17,19,36,.18)`
* Add: `--cmds-g-shadow-elevation-3: 0 4px 8px rgba(17,19,36,.18)`
* Add: `--cmds-g-shadow-elevation-4: 0 4px 16px rgba(17,19,36,.18)`
* Add: `--cmds-g-shadow-level-panel: 0 2px 0 0 rgba(17,19,36, 0.05)`
* Add: `--cmds-g-shadow-level-menu: 0 2px 4px rgba(17,19,36,.18)`
* Add: `--cmds-g-shadow-level-popup: 0 2px 4px rgba(17,19,36,.18)`
* Add: `--cmds-g-shadow-level-notification: 0 4px 8px rgba(17,19,36,.18)`
* Add: `--cmds-g-shadow-level-overlay: 0 4px 16px rgba(17,19,36,.18)`

#### 12.8.0 (23 Jul 2024)
* Add: `--cmds-g-color-background-status-info`. 
* Add: `--cmds-g-color-background-status-error`. 
* Add: `--cmds-g-color-background-status-warning`.
* Add: `--cmds-g-color-background-status-success`.

#### 12.7.0 (23 Jul 2024)
* Add: `--cmds-g-form-field-focus-border-color`.

#### 12.6.0 (22 Jul 2024)
* Add: `--cmds-g-color-background-overlay`
* Add: `--cmds-g-color-background-dialog`

#### 12.5.0 (19 Jul 2024)
* Add: `--cmds-g-form-label-color`, `--cmds-g-form-field-background-color`, `--cmds-g-form-field-border-color`, `--cmds-g-form-field-text-color`, `--cmds-g-form-field-hover-border-color`, `--cmds-g-form-field-hover-shadow-color`, `--cmds-g-form-field-invalid-border-color`, `--cmds-g-form-field-invalid-hover-border-color`, `--cmds-g-color-border-secondary`, `--cmds-g-color-highlight`, `--cmds-g-color-selected`, `--cmds-g-color-selected-active`, `--cmds-g-button-tertiary-background-color`, `--cmds-g-button-tertiary-text-color`, `--cmds-g-button-tertiary-hover-background-color`, `--cmds-g-button-tertiary-hover-text-color`, `--cmds-g-button-tertiary-focus-background-color`, `--cmds-g-button-tertiary-disabled-background-color`, `--cmds-g-button-tertiary-disabled-text-color`, `--cmds-g-color-menu-active`, `--cmds-g-color-background-focus`.

#### 12.4.0 (17 Jul 2024)
* Add: `--cmds-g-button-link-destructive-hover-text-color`.

#### 12.3.0 (16 Jul 2024)
* Add: `--cmds-g-color-hover`, `--cmds-g-color-background-panel`,
`--cmds-g-color-background-panel-tinted`, `--cmds-g-color-background-popup`, `--cmds-g-color-background-menu`, `--cmds-g-color-background-sidebar`, `--cmds-g-color-background-header`, `--cmds-g-color-background-stage`.

#### 12.2.0 (5 Jul 2024)
* Add: Aliases for `$cmds-g-color-bg-dark`, `$cmds-g-color-bg-light`, and `$cmds-g-color-bg-medium` with  `$cmds-g-color-background-dark`, `$cmds-g-color-background-light` and `$cmds-g-color-background-medium` to stay consistent with `$cmds-g-color-background-primary`

#### 12.1.0 (5 Jul 2024)
* Add: `--cmds-g-color-focus-invalid` for invalid and focused state.

#### 12.0.0 (30 Jan 2024)
* Change: Update `$cmds-g-color-text-secondary-dark`, `$cmds-g-color-text-secondary-medium`, `$cmds-g-color-text-supplementary`, and `$cmds-g-color-link-secondary` to `$cmds-g-color-grey-distinct` (`#64748d`).
* Add: New `$cmds-g-color-text-secondary` variable for `$cmds-g-color-grey-distinct` (`#64748d`).

#### 11.0.4 (19 Jan 2024)
* Update: Typography variable visibility, for documentation website change only.

#### 11.0.3 (16 Dec 2023)
* Fix: Restore `$cmds-g-color-blue-600`.

#### 11.0.2 (15 Dec 2023)
⚠️ This version contains breaking changes. `$cmds-g-color-blue-600` was mistakenly removed.
* Fix: Alias for `$cmds-g-color-link`, for documentation website change only.

#### 11.0.1 (15 Dec 2023)
* Change: Update `$cmds-g-color-link` to `$cmds-g-color-blue-darker` (`#1a6ee4`).
* Fix: Update `$cmds-g-font-family` to include Helvetica and Arial between Helvetica Neue and sans-serif.

#### 10.0.0 (1 Nov 2023)
* Add: `$cmds-g-font-family-open-sans` for a font stack using Open Sans and Helvetica Neue, Helvetica, Arial, and sans-serif as fallbacks.
* Change: Font stack from Graphik to Open Sans and font weight from 500 to 600 in:
    * `$cmds-g-typography-font-title-xl`
    * `$cmds-g-typography-font-title-1`
    * `$cmds-g-typography-font-title-2`
    * `$cmds-g-typography-font-subtitle`
    * `$cmds-g-typography-font-body`
    * `$cmds-g-typography-font-small`
* Change: `$cmds-g-font-weight-semi-bold` and `$cmds-g-font-weight--medium` value from 500 to 600.

#### 9.0.0 (10 Oct 2023)
* Change: Update `$cmds-g-color-text-primary` to `$cmds-g-color-almost-black` (`#2a2941`).
* Change: Update `$cmds-g-label-color` to `$cmds-g-color-almost-black` (`#2a2941`).
* Change: Update `$cmds-g-form-text-color`, $cmds-g-button-secondary-text-color`, and `$cmds-g-icon-button-none-hover-icon-color` to `$cmds-g-color-text-primary`.

#### 8.4.0 (19 Sep 2023)
* Add: new colors in preparation for replacement of primary colors. `#64748d` will become `$cmds-g-color-text-secondary-medium` and `#1a6ee4` will become the new `$cmds-g-color-link`. Current names for these are `
`, and `cmds-g-color-blue-darker`.

#### 8.3.0 (18 Sep 2023)
* Add: Automatically generated custom property snippets for VS Code `cmds-custom-props.code-snippets`.

#### 8.2.0 (17 Jul 2023)
* Add: Form control-related global tokens for checkbox and radio elements.

#### 8.1.0 (13 Jul 2023)
* Add: Button-related global tokens for background, border, hover, and text colours.

#### 8.0.0 (5 Jul 2023)
* Remove: Unused global variables related to form elements.

#### 7.6.0 (4 Jul 2023)
* Add: Form-related global token for text colour.

#### 7.5.0 (30 Jun 2023)
* Add: Form-related global tokens for invalid state.

#### 7.4.0 (30 Jun 2023)
* Add: Form-related global tokens for background, border, shadow, hover, and focus colours.

#### 7.3.0 (27 Jun 2023)
* Add: `$cmds-g-color-focus` to create a token for the main focus colour in the application.

#### 7.2.0 (23 Jun 2023)
* Add: `$cmds-g-color-background-primary` to create a token for the main background colour in the application.

#### 7.1.0 (25 Jan 2023)
* Add: `$cmds-g-color-text-error` for `#ad0201` hex value.

#### 7.0.0 (29 Aug 2022)
* Change: Separate out `scss` utilities from main `index` file. These are now accessible by importing `index-utility.scss`;

#### 6.5.0 (27 Apr 2022)
* Add: `$cmds-g-space-mini` for 12px spacing value.

#### 6.4.0 (1 Mar 2022)
* Add: `$cmds-g-space-micro` for 4px spacing value.

#### 6.3.2 (23 Dec 2021)
* Add: Categories for variables where it was missing.
* Update: Categories for existing variables to be more generic.

#### 6.3.0 (25 Nov 2021)
* Add: new set of Envelope colours with `light` and `lighter` shades.

#### 6.2.2 (25 Oct 2021)
* Fix: Global tokens display types that should have been `background` (website only).

#### 6.2.1 (25 Oct 2021)
* Fix: Missing documentation export (website only).

#### 6.2.0 (22 Oct 2021)
* Add: Typographic variables and font-stack variables.

#### 6.1.0 (2 Feb 2021)
* Add: hide legacy typographic values from documentation.

#### 6.0.0 (28 Jan 2021)
* Remove: `index.css` from the css-internal package.

#### 5.6.0 (1 Dec 2020)
* Add: elevation tokens `$cmds-g-elevation-0`, `$cmds-g-elevation-1`, `$cmds-g-elevation-2`, `$cmds-g-elevation-3`.

#### 5.5.0 (22 Oct 2020)
* Add: `$cmds-g-color-stateful-highlight`.

#### 5.4.0 (24 Aug 2020)
* Add: hidden:true to documentation where variables were now out of date.

#### 5.3.0 (9 Jul 2020)
- Add: Custom properties .scss file, this makes it possible to import `customproperties.scss` from `@cmds/css-internal`

#### 5.2.14 (15 Apr 2020)
- Add: Create the concept of global tokens which can be generated as aliases to other colours and shared with the CMDS documentation.

#### 5.1.1 (3 Apr 2020)

-   Add: Generate the CSS.

#### 5.1.0 (3 Apr 2020)

-   Add: Some components are still using the green legacy color code so bring them back in for now.

#### 5.0.0 (31 Jan 2020)

-   Change: the underlying way in which we organise our variables, this change makes the Javascript files the source of truth. `npm run tokens` will generate a new `index.scss` file which can be used by css. Each of the javascript files are exported so the same values can be used in JS - such as in our documentation

#### 4.1.0 (13 Nov 2019)

-   Add: Border radius variables.

#### 4.0.0 (11 Nov 2019)

-   Update: Height of form input.

#### 3.4.0 (18 Oct 2019)

-   Add: Named layer variables.

#### 3.3.0 (8 Aug 2019)

-   Add new Envelop typography styles including size, weights and titles.
-   Move the old typography styles to legacy.

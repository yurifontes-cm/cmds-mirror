import React, {PureComponent} from 'react';

/**
 * The global styles containing class based components.
 *
 * ## 🌈 Grid Layout
 *
 * ### Grid container class
 * - `.cmds-grid`
 *
 * ### Grid item classes
 * - `.cmds-grid-1` to `.cmds-grid-12`
 *
 * **N.B.** at the moment, mixing different grid items (e.g., `cmds-grid-2` along with `cmds-grid-4`) may break the grid layout.
 *
 * ### Grid modifiers
 * - `.cmds-grid--fluid`: set the grid container to 100% width with no max-width. The width can be set in the component level.
 * - `.cmds-grid--wrap`: allow the grid items flowed into multiple lines.
 * - `.cmds-grid--center`: center the grid items.
 * - `.cmds-grid--split`: **should be used in the grid item.** The positive free space will be taken up to the left dimension and the last flex item(s) will be pushed to the right.
 * - `.cmds-grid--gutter-<size>`: applies a fixed gutter to grid items
 * ### Debug
 * To display the grid guideline, locate to `@cmds/css-global/src/imports/grid.scss` and change to:
 * ```
 * $cmds-grid: (
 *     debug: true,
 * );
 * ```
 *
 * ## 🍯 Fixed Header Layout
 *
 * - Start with the wrapper: `.cmds-l-fixed-header`. Both the header and main content area need to be wrapped with an element (such as a
 * `div`) that has this class.
 * - The two direct children of the wrapper are `.cmds-l-fixed-header__header` and `.cmds-l-fixed-header__main`, which are the header and
 * main content areas of the layout, respectively.
 * - To add the base visual styles to the header, use the class `cmds-header` in conjunction with `.cmds-l-fixed-header__main`.
 *
 *
 */

class CssGlobal extends PureComponent {
    render() {}
}

export {CssGlobal};

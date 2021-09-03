import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import {DarkModeContext} from '@cmds/dark-mode-provider'
import './Table.scss';
import './StickyTable.scss';

interface Props {
    /**
     * Adds styling to the component.
     */
    appearance?: 'data-table' | 'none';
    /**
     * Set cell spacing. The Table cells have spacing by default; `none` will turn it off.
     */
    cellSpacing?: 'none';
    /**
     * Sets the vertical spacing of the cells.
     */
    density?: 'x-compact' | 'comfortable';
    /**
     * Contents of the Table. only `<thead>` and `<tbody>` are permitted as direct children.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the last row of the Table has a border. Turned off by default.
     */
    hasBorderBottom?: boolean;
    /**
     * Signals if the sticky header has a cover to conceal checkboxes from selectable table rows (`Tr` component) when scrolling.
     *
     * Requirements:
     * - `isSticky={true}`
     */
    hasStickyHeaderCover?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Sets the Table's `th` elements to be position sticky.
     *
     * Requirements:
     * - table rows in `tbody` must use `Tr` component
     */
    isSticky?: boolean;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Allows the table's columns to be rigid or fluid. Useful if you want to use `overflow-x`.
     */
    isFlexible?: boolean;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

class Table extends PureComponent<Props> {
    static defaultProps = {
        appearance: 'data-table',
        hasBorderBottom: false,
        hasStickyHeaderCover: true,
        density: 'comfortable',
        isFlexible: true,
        version: 'current',
    }

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

    render() {
        const {
            appearance,
            cellSpacing,
            children,
            density,
            hasBorderBottom,
            hasStickyHeaderCover,
            id,
            isFlexible,
            isSticky,
            qaOverride,
            version,
        } = this.props;
        const {theme} = this.context;
        const classList = classNames(
            {
                'cmds-table': true,
                [`cmds-table--theme-${theme}`]: theme,
                [`cmds-table--version-${version}`]: true,
                [`cmds-table--is-sticky`]: isSticky,
                [`cmds-table--has-sticky-header-cover`]: hasStickyHeaderCover && isSticky,
                [`cmds-table--density-${density}`]: density,
                [`cmds-table--is-flexible`]: isFlexible,
                [`cmds-table--${appearance}`]: appearance,
                [`cmds-table--cellspacing-${cellSpacing}`]: cellSpacing,
                [`cmds-table--has-border-bottom`]: hasBorderBottom,
                [`qa-table-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            }
        );

        return <table className={classList}>{children}</table>;
    }
}

export {Table};

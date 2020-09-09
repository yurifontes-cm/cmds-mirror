import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Table.scss';
import './StickyTable.scss';

interface Props {
    appearance?: 'data-table';
    density?: 'x-compact' | 'compact' | 'comfortable';
    cellSpacing?: 'none';
    children: React.ReactNode | React.ReactNode[];
    hasBorderBottom?: boolean;
    id: string;
    isSticky?: boolean;
    qaOverride?: string;
}

class Table extends PureComponent<Props> {
    static propTypes = {
        /**
         * Adds styling to the component.
         */
        appearance: PropTypes.oneOf(['data-table']),
        /**
         * Set cell spacing. The Table cells have spacing by default; `none` will turn it off.
         */
        cellSpacing: PropTypes.oneOf(['none']),
        /**
         * Contents of the Table. only `<thead>` and `<tbody>` are permitted as direct children.
         */
        children: PropTypes.node.isRequired,
        /**
         * Sets the vertical spacing of the cells; defaults to comfortable.
         */
        density: PropTypes.oneOf(['compact', 'comfortable']),
        /**
         * Signals if the last row of the Table has a border. Turned off by default.
         */
        hasBorderBottom: PropTypes.bool,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string,
        /**
         * Sets the Table's `th` elements to be position sticky.
         *
         * Requirements:
         * - `appearance="data-table"`
         * - table rows in `tbody` must use `Tr` component
         */
        isSticky: PropTypes.bool,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        hasBorderBottom: false,
        density: 'comfortable',
    }

    render() {
        const {
            appearance,
            cellSpacing,
            children,
            density,
            hasBorderBottom,
            id,
            isSticky,
            qaOverride,
        } = this.props;

        const classList = classNames(
            {
                'cmds-table': true,
                [`cmds-table--is-sticky`]: appearance === 'data-table' && isSticky,
                [`cmds-table--density-${density}`]: density,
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

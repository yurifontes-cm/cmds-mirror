import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Table.scss';

/**
 * The main table that is used for displaying tabular data in the table element (`<table>`).
 *
 * Only the table header element (`<thead>`) and the table body element (`<tbody>`) can be a direct child of this component. The table
 * body element is required, but the table header is optional.
 *
 * A table row (`<tr>`) must wrap each row of table cells (**Td**) in both the table header and table body. In the table header, the cells
 * are represented by **Th**.
 *
 * The **Th** and **Td** components both accept `textAlign` and `verticalAlign` as props. It can take one of the following values:
 * * left
 * * center
 * * right
 *
 * The **Th** component allows for a fixed width to be specified for the corresponding column, using `widthValue` as a number:
 *
 * ```html
 * <Th widthValue={10} widthUnit="rem">Table heading</Th>
 * ```
 *
 * The property `widthUnit` can take one of the following values:
 * * `%` (percent)
 * * `px` (pixels)
 * * `rem`
 */

class Table extends PureComponent {
    static propTypes = {
        /**
         * Child elements: only `<thead>` and `<tbody>` are permitted as direct children.
         */
        children: PropTypes.node.isRequired,
    };

    render() {
        const {
            children,
            className,
        } = this.props;

        const classList = classNames({
            'cmds-table': true,
        }, className);

        return (
            <table
                className={classList}
            >
                {children}
            </table>
        );
    }
}

export {Table};

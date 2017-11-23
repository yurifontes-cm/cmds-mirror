import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Table.scss';

/**
 * The main table that is used for displaying tabular data.
 *
 * This component is a table element (`<table>`) that is used to wrap the following components:
 *
 * * [Th](/table/th)
 * * [Td](/table/td)
 *
 * Only the table header element (`<thead>`) and the table body element (`<tbody>`) can be a direct child of this component. The table
 * body element is required, but the table header is optional.
 *
 * A table row (`<tr>`) must wrap a row of table cells ([Td](/table/td)) in the table body. [Th](/table/th) is used for cells in the table
 * header.
 *
 */

class Table extends PureComponent {
    static propTypes = {
        /**
         * Child elements: only a [Table body](/table/body) and a [Table header](/table/header) component.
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

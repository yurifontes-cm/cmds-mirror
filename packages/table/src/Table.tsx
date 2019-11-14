import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import './Table.scss';

interface Props {
    appearance: 'data-table';
    children: React.ReactNode | React.ReactNode[];
    className?: string;
}

/**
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
 * The **Th** component allows for a fixed width to be specified for the corresponding column, using `width`:
 *
 * ```html
 * <Th width="33%">Table heading</Th>
 * ```
 */

class Table extends PureComponent<Props> {
    static propTypes = {
        /**
         * Child elements: only `<thead>` and `<tbody>` are permitted as direct children.
         */
        children: PropTypes.node.isRequired
    };

    render() {
        const {
            appearance,
            children,
            className
        } = this.props;

        const classList = classNames(
            {
                'cmds-table': true,
                [`cmds-table--${appearance}`]: appearance,
            },
            className
        );

        return <table className={classList}>{children}</table>;
    }
}

export {Table};

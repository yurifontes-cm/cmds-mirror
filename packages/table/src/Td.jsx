import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

class Td extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Align a cell's content to the right, only applicable to **numerical** content.
         */
        isAlignedRight: PropTypes.bool,
        /**
         * Used to denote that a cell belongs to a sortable column.
         */
        isSortable: PropTypes.bool,
    };

    render() {
        const {
            children,
            className,
            ...props
        } = this.props;

        const classList = classNames({
            'c-td': true,
            // ['c-td--align-right']: isAlignedRight,
            // 'c-td--sortable': isSortable,
        }, className);

        return (
            <td
                className={classList}
                {...props}
            >
                {children}
            </td>
        );
    }
}

export {Td};

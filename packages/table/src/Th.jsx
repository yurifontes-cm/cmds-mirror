import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';

export const Th = ({
    children,
    ...props
}) => {

    const classList = classNames({
        'c-td': true,
        // ['c-td--align-right']: isAlignedRight,
        // 'c-td--sortable': isSortable,
    });

    return (
        <td
            className={classList}
            {...props}
        >
            {children}
        </td>
    );
};

Td.propTypes = {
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
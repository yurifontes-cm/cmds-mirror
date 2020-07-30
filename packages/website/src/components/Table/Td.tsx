import React from 'react';
import classNames from 'classnames';

interface Td {
    children: React.ReactNode;
    verticalAlign?: string;
}
const Td = ({children, verticalAlign}: Td) => {
    const classList = classNames({
        'cmds-docs-table__cell': true,
        [`cmds-docs-table__cell--align-${verticalAlign}`]: verticalAlign,
    });

    return (
        <td className={classList}>
            {children}
        </td>
    )
}

export {Td};
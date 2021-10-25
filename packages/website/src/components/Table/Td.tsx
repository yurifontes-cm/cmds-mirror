import React, {useEffect, useState} from 'react';
import classNames from 'classnames';

interface Td {
    children: React.ReactNode;
    textAlign?: string;
    verticalAlign?: string;
}
const Td = ({children, verticalAlign, textAlign}: Td) => {
    const classList = classNames({
        'cmds-docs-table__cell': true,
        [`cmds-docs-table__cell--align-${verticalAlign}`]: verticalAlign,
        [`cmds-docs-table__cell--text-align-${textAlign}`]: textAlign,
    });

    return <td className={classList}>{children}</td>;
};

export {Td};

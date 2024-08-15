import React, {useEffect, useState} from 'react';
import classNames from 'classnames';

interface ThTypes {
    children: React.ReactNode;
    scope?: string;
    width?: string;
    className?: string;
}

const Th = ({children, scope, width, className}: ThTypes) => {
    const thStyle = {
        width: `${width}`,
    };

    return (
        <th
            className={classNames({
            'cmds-docs-table__heading': true,
        }, className)} scope={scope} style={thStyle}>
            {children}
        </th>
    );
};

export {Th};

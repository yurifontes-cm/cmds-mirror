import React from 'react';

interface ThTypes {
    children: React.ReactNode;
    scope?: string;
    width?: string;
}

const Th = ({children, scope, width}: ThTypes) => {
    const thStyle = {
        width: `${width}`
    }

    return (
        <th
            className="cmds-docs-table__heading"
            scope={scope}
            style={thStyle}
        >
            {children}
        </th>
    )
}

export {Th};
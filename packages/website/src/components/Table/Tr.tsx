import React from 'react';

interface Tr {
    children: React.ReactNode;
}

const Tr = ({children}: Tr) => {
    return (
        <tr className="cmds-docs-table__row">
            {children}
        </tr>
    )
}

export {Tr};
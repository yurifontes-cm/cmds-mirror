import React from 'react';
import './Table.css';

interface Table {
    children: React.ReactNode;
}

const Table = ({children}: Table) => {
    return (
        <table className="cmds-docs-table">
            {children}
        </table>
    )
}

export {Table};
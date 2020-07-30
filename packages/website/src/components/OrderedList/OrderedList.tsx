import React from 'react';
import './OrderedList.css';

interface OrderedList {
    children: React.ReactNode;
}

const OrderedList = ({children}: OrderedList) => {

    return (
        <ol className="cmds-docs-ordered-list">
            {children}
        </ol>
    )
}

export {OrderedList};
import React from 'react';
interface ArrowDownProps {
    className: string;
}
/* eslint-disable */
const ArrowDownIcon = ({className}: ArrowDownProps) => (
    <svg aria-hidden="true" className={`cmds-icon cmds-icon--size-16 ${className}`} focusable="false" fill="currentColor" viewBox="0 0 8 4">
        <path d="M0 0l4 4 4-4" fill-rule="evenodd"></path>
    </svg>
);

export {ArrowDownIcon};
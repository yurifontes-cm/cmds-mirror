import React from 'react';
interface CaretIconProps {
    className: string;
}

const CaretIcon = ({className}: CaretIconProps) => (
    <svg
        aria-hidden="true"
        className={`cmds-icon cmds-icon--size-16 ${className}`}
        focusable="false"
        fill="currentColor"
        viewBox="0 0 8 4">
        <path d="M0 0l4 4 4-4" fillRule="evenodd"></path>
    </svg>
);

export {CaretIcon};

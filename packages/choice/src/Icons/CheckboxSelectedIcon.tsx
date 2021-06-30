import React from 'react';
import {Icon} from '@cmds/icon';

const CheckboxSelectedIcon = () => {
    return (
        <Icon
            fill="none"
            size="20"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
        >
            <path
                d="M9 11l3 3L22 4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
};

export {CheckboxSelectedIcon};

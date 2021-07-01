import React from 'react';
import {Icon} from '@cmds/icon';

const CheckboxIcon = () => {
    return (
        <Icon
            fill="none"
            size="20"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
        >
            <path
                d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
};

export {CheckboxIcon};

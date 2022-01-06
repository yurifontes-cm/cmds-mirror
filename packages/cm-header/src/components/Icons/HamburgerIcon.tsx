import React from 'react';
import {Icon} from '@cmds/icon';

const HamburgerIcon = () => {
    return (
        <Icon
            fill="none"
            size="20"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
        >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </Icon>
    );
};

export {HamburgerIcon};

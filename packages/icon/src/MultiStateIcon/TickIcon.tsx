import React from 'react';

const TickIcon = ({...props}) => (
    <React.Fragment>
        <circle
            stroke="currentColor"
            className="cmds-icon-tick__path cmds-icon-tick__circle"
            cx="27"
            cy="27"
            fill="none"
            r="25"
        />
        <path
            stroke="currentColor"
            className="cmds-icon-tick__path cmds-icon-tick__check"
            d="M14.1 27.2l7.1 7.2 16.7-16.8"
            fill="none"
        />
    </React.Fragment>
);

export {TickIcon};
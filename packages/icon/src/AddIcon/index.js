import React from 'react';
import classNames from 'classnames';

/* eslint-disable max-len */
export const AddIcon = ({size = '16', color = 'currentColor', className}) => (
    <svg
        aria-hidden="true"
        className={classNames(
            'cmds-icon',
            {
                [`cmds-icon--size-${size}`]: true,
            },
            className
        )}
        viewBox="0 0 10 10"
    >
        <path d="M10 4H6V0H4v4H0v2h4v4h2V6h4V4z"
            fill={color}
        />
    </svg>
);
/* eslint-disable max-len */

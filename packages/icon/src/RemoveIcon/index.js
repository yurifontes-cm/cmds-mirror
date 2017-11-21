import React from 'react';
import classNames from 'classnames';
import './RemoveIcon.scss';

/* eslint-disable max-len */
export const RemoveIcon = ({size = '8', color = 'currentColor', className}) => (
    <svg
        aria-hidden="true"
        className={classNames(
            'c-icon',
            {
                [`c-icon--size-${size}`]: true,
            },
            className
        )}
        viewBox="0 0 10 10"
    >
        <path d="M1 4h8v2H1z"
            fill={color}
        />
    </svg>
);
/* eslint-disable max-len */

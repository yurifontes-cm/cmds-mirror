import React from 'react';
import classNames from 'classnames';
import './ResetIcon.scss';

/* eslint-disable max-len */
export const ResetIcon = ({size = '8', color = 'currentColor', className}) => (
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
        <path
            d="M10 4H8.34A3.48 3.48 0 0 0 6.2 1.71L6 1.66V0H4v1.65A3.49 3.49 0 0 0 1.71 3.8V4H0v2h1.66A3.48 3.48 0 0 0 3.8 8.29l.2.05V10h2V8.35A3.49 3.49 0 0 0 8.29 6.2V6H10zM6.88 5.68a2 2 0 1 1-.07-1.53 2 2 0 0 1 .07 1.53z"
            fill={color}
        />
    </svg>
);
/* eslint-disable max-len */

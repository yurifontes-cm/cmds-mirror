import React from 'react';
import classNames from 'classnames';
import './ArrowDownIcon.scss';

/* eslint-disable max-len */
export const ArrowDownIcon = ({size = '8', color = 'currentColor', className}) => (
    <svg
        aria-hidden="true"
        className={classNames(
            'c-icon',
            {
                [`c-icon--size-${size}`]: true,
            },
            className
        )}
        viewBox="0 0 8 4"
    >
        <path d="M0 0l4 4 4-4"
            fill={color}
            fillRule="evenodd"
        />
    </svg>
);
/* eslint-disable max-len */

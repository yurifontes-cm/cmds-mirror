import React from 'react';
import classNames from 'classnames';
import './SearchIcon.scss';

/* eslint-disable max-len */
export const SearchIcon = ({size = '8', color = 'currentColor', className}) => (
    <svg
        aria-hidden="true"
        className={classNames(
            'c-icon',
            {
                [`c-icon--size-${size}`]: true,
            },
            className
        )}
        viewBox="0 0 32 32"
    >
        <path
            d="M24 23.543l-4.356-4.356c.875-1.168 1.4-2.614 1.4-4.186 0-3.865-3.135-7-7-7s-7 3.135-7 7 3.133 7 7 7c1.57 0 3.017-.524 4.185-1.398l4.355 4.356L24 23.543zM9.043 15c0-2.757 2.243-5 5-5s5 2.243 5 5-2.243 5-5 5-5-2.243-5-5z"
            fill={color}
            fillRule="evenodd"
        />
    </svg>
);
/* eslint-disable max-len */

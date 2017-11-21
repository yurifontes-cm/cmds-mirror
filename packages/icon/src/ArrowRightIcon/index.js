import React from 'react';
import classNames from 'classnames';
import './ArrowRightIcon.scss';

/* eslint-disable max-len */
export const ArrowRightIcon = ({size = '8', color = 'currentColor', className}) => (
    <svg
        aria-hidden="true"
        className={classNames(
            'c-icon',
            {
                [`c-icon--size-${size}`]: true,
            },
            className
        )}
        viewBox="0 0 14 12"
    >
        <path
            d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
            fill={color}
            fillRule="evenodd"
        />
    </svg>
);
/* eslint-disable max-len */

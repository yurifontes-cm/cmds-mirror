import React from 'react';
import classNames from 'classnames';
import './CaretIcon.scss';

/* eslint-disable max-len */
export const CaretIcon = ({className}) => (
    <svg aria-hidden="true"
        className={classNames('c-icon', className)}
        viewBox="0 0 10 7"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M4.95 4.07L2.12 1.244c-.39-.39-1.023-.39-1.413 0-.39.39-.39 1.024 0 1.414L3.95 5.9c.187.187.44.292.707.292h.585c.266 0 .52-.105.708-.292l3.242-3.243c.39-.39.39-1.024 0-1.414-.39-.39-1.024-.39-1.414 0L4.95 4.07z"
            fill="currentColor"
            fillRule="evenodd"
        />
    </svg>
);
/* eslint-disable max-len */

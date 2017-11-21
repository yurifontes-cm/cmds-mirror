import React from 'react';
import classNames from 'classnames';
import './CloseIcon.scss';

/* eslint-disable max-len */
export const CloseIcon = ({size = '8', color = 'currentColor', className}) => (
    <svg
        aria-hidden="true"
        className={classNames(
            'c-icon',
            {
                [`c-icon--size-${size}`]: true,
            },
            className
        )}
        viewBox="0 0 512 512"
    >
        <path
            d="M437.5 386.6L306.9 256l130.6-130.6c14.1-14.1 14.1-36.8 0-50.9-14.1-14.1-36.8-14.1-50.9 0L256 205.1 125.4 74.5c-14.1-14.1-36.8-14.1-50.9 0-14.1 14.1-14.1 36.8 0 50.9L205.1 256 74.5 386.6c-14.1 14.1-14.1 36.8 0 50.9 14.1 14.1 36.8 14.1 50.9 0L256 306.9l130.6 130.6c14.1 14.1 36.8 14.1 50.9 0 14-14.1 14-36.9 0-50.9z"
            fill={color}
            fillRule="evenodd"
        />
    </svg>
);
/* eslint-disable max-len */

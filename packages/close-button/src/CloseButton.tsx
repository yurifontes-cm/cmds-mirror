import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {LargeCloseIcon} from './LargeCloseIcon';
import './CloseButton.scss';

interface CloseButtonProps {
    onClick: () => void;
    ariaLabel?: string;
    qaHook?: string;
    size?: 'small' | 'large';
    className?: string;
    spacing: 'even' | 'wide';
}
const CloseButton = ({
    spacing = 'even',
    className,
    size = 'small',
    qaHook,
    onClick,
    ariaLabel = 'Close Button',
}: CloseButtonProps) => {
    return (
        <button
            aria-label={ariaLabel}
            className={classNames({
                'cmds-close-button': true,
                [`qa-${qaHook}`]: qaHook,
                [`${className}`]: className,
                [`cmds-close-button--${spacing}`]: spacing,
            })}
            onClick={onClick}>
            {size === 'small' ? <CloseIcon size="16" /> : <LargeCloseIcon />}
        </button>
    );
};

export {CloseButton};

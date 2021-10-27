import React, {forwardRef} from 'react';
import {Spinner} from '@cmds/spinner';

import './Button.scss';

interface InternalButtonProps {
    iconSlotLeft?: React.ReactNode | React.ReactNode[];
    iconSlotRight?: React.ReactNode | React.ReactNode[];
    iconTitle?: string;
    isIconOnly: boolean;
    isLoading: boolean;
    /**
     * Contents of the Button.
     */
    children?: React.ReactNode | React.ReactNode[];
}

const InnerButton = ({
    isIconOnly,
    isLoading,
    iconTitle,
    iconSlotLeft,
    iconSlotRight,
    children,
}: InternalButtonProps) => {
    return (
        <span className="cmds-button__inner">
            {isIconOnly && <span className="cmds-button__svg-title">{iconTitle}</span>}
            {isLoading && (
                <span className="cmds-button__loading-wrapper">
                    <span className="cmds-g-visuallyhidden">Currently loading...</span>
                    <Spinner />
                </span>
            )}
            {iconSlotLeft && <div className="cmds-button__icon-slot">{iconSlotLeft}</div>}
            <span className="cmds-button__text">{children}</span>
            {iconSlotRight && <div className="cmds-button__icon-slot">{iconSlotRight}</div>}
        </span>
    );
};

export {InnerButton};

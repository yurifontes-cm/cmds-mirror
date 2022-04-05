import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import './InlineDialogButton.scss';

export interface InlineDialogButtonProps {
    /**
     * Text used to describe button action.
     */
    assistiveText: string;
    /**
     * Allows a CSS class to be applied to the component.
     */
    className?: string;
    /**
     * A unique identifier for the component.
     */
    id?: string;
    /**
     * Contents of the button.
     */
    children?: React.ReactNode;
    /**
     * Callback for key press on the button.
     */
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    /**
     * Callback for click on the button.
     */
    onClick?: (event?: React.FormEvent<HTMLButtonElement>) => void;
    /**
     * Allows you to add an icon to the button.
     */
    iconSlot?: React.ReactNode;
    /**
     * Signals if the button is dismissible (with a close icon).
     */
    isDismissible?: boolean;
    /**
     * Callback for when the dismiss button is fired.
     */
    onDismiss?: () => void;
}

const InlineDialogButton = ({
    assistiveText,
    className = '',
    children,
    id,
    onKeyDown,
    onClick,
    iconSlot,
    isDismissible,
    onDismiss = () => {},
}: InlineDialogButtonProps) => {

    const isIconOnly = !children;

    if (assistiveText.trim() === '') {
        throw new Error('No assistive text present for screen readers. Add assistiveText to the InlineDialogButton to explain what this button does.');
    }

    return (
        <div
            className={classNames({
            'is-icon-only': isIconOnly,
            'is-dismissible': isDismissible,
            'cmds-inline-dialog-button': true,
        })}>
        <button
            type="button"
            onKeyDown={onKeyDown}
            onClick={onClick}
            id={id}
            className={classNames({
                [`${className}`]: className,
                [`qa-inline-dialog-button-${id}`]: id,
                'cmds-inline-dialog-button__trigger': true,
            })}>
            <span className="cmds-inline-dialog-button__inner">
                {iconSlot
                ? <span className="cmds-inline-dialog-button__icon">
                    {isIconOnly && <span className="cmds-g-visuallyhidden">{assistiveText}</span>}
                    {iconSlot}
                </span> : null}
                {children ? <span className="cmds-inline-dialog-button__text">
                    {children}
                </span> : null }
            </span>
        </button>
        {isDismissible
        ? <button className="cmds-inline-dialog-button__dismissible-button" type="button" onClick={onDismiss}>
            <span className="cmds-g-visuallyhidden">Reset {assistiveText}</span>
            <CloseIcon
                size="small"
            />
        </button> : null}
        </div>
    )
}

export {InlineDialogButton}
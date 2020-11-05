import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import './InlineDialogButton.scss';

export interface InlineDialogButtonProps {
    assistiveText: string;
    className?: string;
    id?: string;
    children?: React.ReactNode;
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    onClick?: (event?: React.FormEvent<HTMLButtonElement>) => void;
    iconSlot?: React.ReactNode;
    isDismissible?: boolean;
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
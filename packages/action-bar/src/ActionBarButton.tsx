import React from 'react';
import classNames from 'classnames';
import './ActionBar.scss';

interface ActionBarButonProps {
    /**
     * A unique identifier for the button.
     */
    id?: string;
    /**
     * Optional class name for the button.
     */
    className?: string;
    /**
     * Signals if the button is disabled.
     */
    disabled?: boolean;
    /**
     * Icon that displays on the left side of the button. On small screens only the icon shows.
     */
    icon: React.ReactNode;
    /**
     * Signals if the button is in an active state, for example, when an associated menu is open.
     */
    isActive?: boolean;
    /**
     * The text content of the button.
     */
    text: React.ReactNode;
    /**
     * Callback for key press on the button.
     */
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    /**
     * Callback for click on the button.
     */
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

// 700 - bring in button text

const ActionBarButton = ({
    id,
    className,
    disabled,
    icon,
    isActive,
    text,
    onKeyDown,
    onClick,
    qaOverride,
}: ActionBarButonProps) => {
    return (
        <button
            id={id}
            className={classNames(
                {
                    'cmds-action-bar__button': true,
                    'cmds-g-layout-grouping': true,
                    'cmds-g-layout-grouping--tiny': true,
                    'is-active': isActive,
                    'is-disabled': disabled,
                    [`qa-${qaOverride}`]: qaOverride,
                },
                className
            )}
            disabled={disabled}
            onClick={onClick}
            onKeyDown={onKeyDown}
            type="button">
            <span className="cmds-action-bar__button-icon">{icon}</span>
            <span className="cmds-action-bar__button-text">{text}</span>
        </button>
    );
};

export {ActionBarButton};

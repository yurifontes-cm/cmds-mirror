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
     * Optional icon that displays on the left side of the button.
     */
    icon?: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the button is in an active state, for example, when an associated menu is open.
     */
    isActive?: boolean;
    /**
     * The text content of the button.
     */
    text: string;
    /**
     * Callback for key press on the button.
     */
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    /**
     * Callback for click on the button.
     */
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
}

const ActionBarButton = ({id, className, disabled, icon, isActive, text, onKeyDown, onClick}: ActionBarButonProps) => {
    return (
        <button
            id={id}
            className={classNames({
                'cmds-action-bar__button': true,
                'cmds-g-layout-grouping': true,
                'cmds-g-layout-grouping--tiny': true,
                'is-active': isActive,
                'is-disabled': disabled,
            }, className)}
            disabled={disabled}
            onClick={onClick}
            onKeyDown={onKeyDown}
            type="button"
        >
            {icon && <span className="cmds-action-bar__button-icon">{icon}</span>}
            <span>{text}</span>
        </button>
    );
};

export {ActionBarButton};

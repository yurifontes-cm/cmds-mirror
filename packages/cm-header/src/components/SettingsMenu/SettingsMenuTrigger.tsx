import React from 'react';
import classNames from 'classnames';
import {CogIcon} from '@cmds/icon';
import './SettingsMenuTrigger.scss';

interface SettingsMenuTriggerProps {
    className?: string;
    onClick?: () => void;
    id?: string;
    type?: 'button' | 'submit' | 'reset';
    isActive?: boolean;
}
const SettingsMenuTrigger = React.forwardRef<HTMLButtonElement, SettingsMenuTriggerProps>(
    ({className, onClick, type, id, isActive}, ref) => {
        return (
            <button
                id={id}
                type={type}
                onClick={onClick}
                ref={ref}
                className={classNames(
                    {
                        'cmds-settings-menu-trigger': true,
                        'qa-menu-target': true,
                        'is-active': isActive,
                    },
                    className
                )}>
                <CogIcon size="16" color="#fff" /> Settings
            </button>
        );
    }
);

export {SettingsMenuTrigger};

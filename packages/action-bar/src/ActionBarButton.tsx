import React from 'react';
import classNames from 'classnames';
import {PreviewIcon} from '@cmds/icon';
import './ActionBar.scss';

interface ActionBarButonProps {
    id?: string;
    className?: string;
    disabled?: boolean;
    icon?: React.ReactNode | React.ReactNode[];
    isActive?: boolean;
    text: string;
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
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
            {icon}
            <span>{text}</span>
        </button>
    );
};

export {ActionBarButton};

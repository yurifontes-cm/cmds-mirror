import React from 'react';
import classNames from 'classnames';
import {PreviewIcon} from '@cmds/icon';
import './ActionBar.scss';

interface ActionBarButonProps {
    disabled?: boolean;
    icon?: React.ReactNode | React.ReactNode[];
    isActive?: boolean;
    text: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
}

const ActionBarButton = ({disabled, icon, isActive, text, onClick}: ActionBarButonProps) => {
    return (
        <button
            className={classNames({
                'cmds-action-bar__button': true,
                'cmds-g-layout-grouping': true,
                'cmds-g-layout-grouping--tiny': true,
                'is-active': isActive,
                'is-disabled': disabled,
            })}
            disabled={disabled}
            onClick={onClick}
            type="button"
        >
            {icon}
            <span>{text}</span>
        </button>
    );
};

export {ActionBarButton};

import React from 'react';
import {PreviewIcon} from '@cmds/icon';
import './ActionBar.scss';

interface ActionBarButonProps {
    icon?: React.ReactNode | React.ReactNode[];
    text: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
}

const ActionBarButton = ({icon, text, onClick}: ActionBarButonProps) => {
    return (
        <button
            className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
            onClick={onClick}
            type="button">
            {icon}
            <span>{text}</span>
        </button>
    );
};

export {ActionBarButton};

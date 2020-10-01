import React from 'react';
import {PreviewIcon} from '@cmds/icon';
import './ActionBar.scss';

interface ActionBarButonProps {
    text: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
}

const ActionBarButton = ({text, onClick}: ActionBarButonProps) => {
    return (
        <button
            className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
            onClick={onClick}>
            <PreviewIcon size="base" />
            <span>{text}</span>
        </button>
    );
};

export {ActionBarButton};

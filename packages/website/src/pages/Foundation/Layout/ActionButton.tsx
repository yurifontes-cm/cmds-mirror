import React, {useEffect, useState} from 'react';
import './ActionButton.css';

interface ActionButton {
    children: React.ReactNode;
    onClick: () => void;
}
const ActionButton = ({children, onClick = () => {}}: ActionButton) => {
    return (
        <button className="cmds-docs-action-button" type="button" onClick={onClick}>
            {children}
        </button>
    );
};

export {ActionButton};

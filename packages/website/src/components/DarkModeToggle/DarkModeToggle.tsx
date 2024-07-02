import React from 'react';
import {Toggle} from '../Toggle';
import './DarkModeToggle.scss';

interface DarkModeToggleProps {
    isActive: boolean;
    onChange: (event?: React.FormEvent<HTMLInputElement>) => void;
}

const DarkModeToggle = ({isActive, onChange}: DarkModeToggleProps) => {
    return (
        <div className="cmds-docs-dark-mode-toggle">
            <Toggle
                id="show-dark-mode"
                name="dark-mode"
                label="Dark mode (beta)"
                checked={isActive}
                onChange={onChange}
            />
        </div>
    );
};

export {DarkModeToggle};

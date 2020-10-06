import React from 'react';
import './ActionBar.scss';

interface ActionBarProps {
    /** Adds actionable element (e.g., button or link) next to `description` */
    actionSlot: React.ReactNode | React.ReactNode[];
    /** Adds buttons in a group on the right side */
    buttonGroup?: React.ReactNode[];
    /** Adds a description on the left side */
    description: string;
}

/**
 * Creates ActionBar component which accepts the description and actionSlot on the left and buttonGroup on the right side.
 */

const ActionBar = ({actionSlot, buttonGroup, description}: ActionBarProps) => {
    return (
        <div className="cmds-action-bar">
            <div className="cmds-g-layout-pinned">
                <div className="cmds-action-bar__description cmds-g-layout-grouping">
                    <div>{description}</div>
                    {actionSlot && <div>{actionSlot}</div>}
                </div>
                {buttonGroup && <div className="cmds-g-layout-grouping">{buttonGroup.map((button) => button)}</div>}
            </div>
        </div>
    );
};

export {ActionBar};

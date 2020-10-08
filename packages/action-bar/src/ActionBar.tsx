import React from 'react';
import './ActionBar.scss';

interface ActionBarProps {
    /** Adds actionable element (e.g., button or link) next to `description` */
    descriptionSlot: React.ReactNode | React.ReactNode[];
    /** Adds buttons in a group on the right side */
    actionSlot?: React.ReactNode[];
    /** Adds a description on the left side */
    description: string;
}

/**
 * Creates ActionBar component which accepts the description and descriptionSlot on the left and actionSlot on the right side.
 */

const ActionBar = ({descriptionSlot, actionSlot, description}: ActionBarProps) => {
    return (
        <div className="cmds-action-bar">
            <div className="cmds-g-layout-pinned">
                <div className="cmds-action-bar__description cmds-g-layout-grouping">
                    <div>{description}</div>
                    {descriptionSlot && <div>{descriptionSlot}</div>}
                </div>
                {actionSlot && <div className="cmds-g-layout-grouping">{actionSlot.map((button) => button)}</div>}
            </div>
        </div>
    );
};

export {ActionBar};

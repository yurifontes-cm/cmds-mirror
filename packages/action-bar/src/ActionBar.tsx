import React from 'react';
import './ActionBar.scss';

interface ActionBarProps {
    /** Adds description and actionable elements on the left side. */
    descriptionSlot: React.ReactNode | React.ReactNode[];
    /** Adds actions in a group on the right side. The component will handle the spacing for multiple children elements. */
    actionSlot?: React.ReactNode[];
}

/**
 * Creates ActionBar component which accepts the description and descriptionSlot on the left and actionSlot on the right side.
 */

const ActionBar = ({descriptionSlot, actionSlot}: ActionBarProps) => {
    return (
        <div className="cmds-action-bar">
            <div className="cmds-g-layout-pinned">
                <div className="cmds-action-bar__description cmds-g-layout-grouping">{descriptionSlot}</div>
                {actionSlot && <div className="cmds-g-layout-grouping">{actionSlot.map((button) => button)}</div>}
            </div>
        </div>
    );
};

export {ActionBar};

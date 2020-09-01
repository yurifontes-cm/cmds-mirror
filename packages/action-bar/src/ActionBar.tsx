import React, {PureComponent} from 'react';
import './ActionBar.scss';

interface ActionBarProps {
    actionSlot?: React.ReactNode | React.ReactNode[];
    buttonGroup?: React.ReactNode[];
    descriptionSlot: React.ReactNode | React.ReactNode[];
}

/**
 * Write your component purpose here.
 */

const ActionBar = ({actionSlot, buttonGroup, descriptionSlot}: ActionBarProps) => {
    return (
        <div className="cmds-action-bar">
            <div className="cmds-g-layout-pinned">
                <div className="cmds-action-bar__description cmds-g-layout-grouping">
                    <div>{descriptionSlot}</div>
                    {actionSlot && <div>{actionSlot}</div>}
                </div>
                {buttonGroup && <div className="cmds-g-layout-grouping">{buttonGroup.map((button) => button)}</div>}
            </div>
        </div>
    );
};

export {ActionBar};

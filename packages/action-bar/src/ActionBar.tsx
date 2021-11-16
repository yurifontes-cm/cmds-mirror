import React from 'react';
import classNames from 'classnames';
import './ActionBar.scss';

interface ActionBarProps {
    /** Adds actions in a group on the right side. The component will handle the spacing for multiple children elements. */
    actionSlot: React.ReactNode[];
    /** Adds description and actionable elements on the left side. */
    descriptionSlot: React.ReactNode | React.ReactNode[];
    /** Provides a way to manage visual breaking changes. */
    version?: 'legacy' | 'current' | 'next';
}

/**
 * Creates ActionBar component which accepts the description and descriptionSlot on the left and actionSlot on the right side.
 */

const ActionBar = ({descriptionSlot, actionSlot, version = 'current'}: ActionBarProps) => {
    return (
        <div
            className={classNames({
            'cmds-action-bar': true,
            [`cmds-action-bar--version-${version}`]: true,
        })}>
            <div className="cmds-g-layout-pinned">
                <div className="cmds-action-bar__description cmds-g-layout-grouping">{descriptionSlot}</div>
                {actionSlot && <div className="cmds-g-layout-grouping">{actionSlot.map((button, index) => {
                    return <React.Fragment key={index}>{button}</React.Fragment>
                })}</div>}
            </div>
        </div>
    );
};

export {ActionBar};

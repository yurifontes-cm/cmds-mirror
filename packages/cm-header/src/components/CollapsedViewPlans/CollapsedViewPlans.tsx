import React from 'react';

import './CollapsedViewPlans.scss';

interface CollapsedViewPlansProps {
    link: string;
}
const CollapsedViewPlans = ({link}: CollapsedViewPlansProps) => {
    return (
        <div className="c-collapsed-view-plans cmds-g-layout-pinned">
            <p className="c-collapsed-view-plans__label">You’re on a free trial</p>
            <a href={link} className="c-collapsed-view-plans__link">
                View plans
            </a>
        </div>
    );
};

export {CollapsedViewPlans};

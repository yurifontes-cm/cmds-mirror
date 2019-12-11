import React from 'react';
import {StatusBadge} from '@cmds/status-badge';

const StatusBadgePreview = () => (
    <div className="cmds-g-layout-grouping">
        <StatusBadge
            badgeValue={0.0}
            id="neutral"
        />
        <StatusBadge
            badgeValue={2}
            id="negative-growth"
            result="growth"
            status="negative"
        />
        <StatusBadge
            badgeValue={8.6}
            id="positive-reduction-value"
            result="reduction"
            status="positive"
        />
    </div>
);

export {StatusBadgePreview};

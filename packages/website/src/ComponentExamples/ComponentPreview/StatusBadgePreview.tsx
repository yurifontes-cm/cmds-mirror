import React from 'react';
import {StatusBadge} from '@cmds/status-badge';

const StatusBadgePreview = () => (
    <div className="cmds-g-layout-grouping">
        <StatusBadge
            badgeValue={0.0}
            id="neutral"
        />
        <StatusBadge
            id="negative-growth"
            result="growth"
            status="negative"
        />
        <StatusBadge
            badgeValue={8.6}
            id="negative-reduction-value"
            result="reduction"
            status="negative"
        />
    </div>
);

export {StatusBadgePreview};

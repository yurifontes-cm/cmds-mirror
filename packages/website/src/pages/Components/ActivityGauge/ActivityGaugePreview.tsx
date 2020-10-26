import React, {useEffect, useState} from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {StatusBadge} from '@cmds/status-badge';

const ActivityGaugePreview = () => (
    <ActivityGauge
        heading="New subscribers"
        id="new-subscribers"
        periodOfTime="30 days"
        comparisonDataA={{value: 156608, percentage: 50}}
        comparisonDataB={{value: 160009, percentage: 40}}
        statusBadgeSlot={
            <StatusBadge
                id="activity-gauge-example-2"
                data={{
                    value: 4.99,
                    result: 'reduction',
                    status: 'positive'
                }}
            />
        }
    />
);

export {ActivityGaugePreview};

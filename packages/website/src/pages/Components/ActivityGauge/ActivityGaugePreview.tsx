import React, {useEffect, useState} from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {StatusBadge} from '@cmds/status-badge';
import './ActivityGaugePreview.scss';

const ActivityGaugePreview = () => (
    <div className="c-activity-gauge-preview">
        <ActivityGauge
            heading="Active"
            id="active"
            periodOfTime="30 days"
            comparisonDataA={{value: 156608, percentage: 50}}
            comparisonDataB={{value: 160009, percentage: 40}}
            statusBadgeSlot={
                <StatusBadge
                    id="activity-gauge-example-2"
                    data={{
                        value: 10,
                        result: 'growth',
                        status: 'positive',
                    }}
                />
            }
        />
        <ActivityGauge
            heading="Inactive"
            id="inactive"
            periodOfTime="30 days"
            comparisonDataA={{value: 655, percentage: 50}}
            comparisonDataB={{value: 700, percentage: 60}}
            statusBadgeSlot={
                <StatusBadge
                    id="activity-gauge-example-2"
                    data={{
                        value: 10,
                        result: 'reduction',
                        status: 'positive',
                    }}
                />
            }
        />
        <ActivityGauge
            heading="Unsubscribed"
            id="unsubscribed"
            periodOfTime="30 days"
            comparisonDataA={{value: 5, percentage: 0.6}}
            comparisonDataB={{value: 2, percentage: 0.2}}
            statusBadgeSlot={
                <StatusBadge
                    id="activity-gauge-example-2"
                    data={{
                        value: 0.4,
                        result: 'growth',
                        status: 'negative',
                    }}
                />
            }
        />
        <div className="c-activity-gauge-preview__legend">
            <p className="c-activity-gauge-preview__legend-current">Current 30 days</p>
            <p className="c-activity-gauge-preview__legend-prior">Previous 30 days</p>
        </div>
    </div>
);

export {ActivityGaugePreview};

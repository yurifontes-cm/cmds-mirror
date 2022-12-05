import React from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {StatusBadge} from '@cmds/status-badge';

import './ActivityGaugeExample.scss';

const ActivityGaugeExample = () => {
    return (
        <figure id="bar-graph-example">
            <div
                style={{
                    padding: '48px',
                    pointerEvents: 'none',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '24px',
                }}>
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
                <div className="c-activity-gauge-example__legend">
                    <p className="c-activity-gauge-example__legend-current">Current 30 days</p>
                    <p className="c-activity-gauge-example__legend-prior">Previous 30 days</p>
                </div>
            </div>
            <figcaption>Example of the ActivityGauge component.</figcaption>
        </figure>
    );
};

export {ActivityGaugeExample};

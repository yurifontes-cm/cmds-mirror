import React from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {StatusBadge} from '@cmds/status-badge';
import '@cmds/activity-gauge/dist/component.css';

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
                <figure className="c-activity-gauge-example__figure-descriptive" role="group">
                    <figcaption className="cmds-g-visuallyhidden">
                        Active is at 50% and has increased by 10.0% in the current 30 days compared to the previous 30
                        days. This is a positive change. Current active is 156608, previous active is 140009.
                    </figcaption>
                    <ActivityGauge
                        heading="Active"
                        id="active"
                        periodOfTime="30 days"
                        comparisonDataA={{value: 156608, percentage: 50}}
                        comparisonDataB={{value: 140009, percentage: 40}}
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
                </figure>
                <figure className="c-activity-gauge-example__figure-descriptive" role="group">
                    <figcaption className="cmds-g-visuallyhidden">
                        Inactive is at 50% and has decreased by 10.0% in the current 30 days compared to the previous 30
                        days. This is a positive change. Current inactive is 655, previous inactive is 700.
                    </figcaption>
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
                </figure>
                <figure className="c-activity-gauge-example__figure-descriptive" role="group">
                    <figcaption className="cmds-g-visuallyhidden">
                        Unsubscribed is at 50% and has increased by 0.4% in the current 30 days compared to the previous
                        30 days. This is a negative change. Current unsubscribed is 5, previous unsubscribed is 2.
                    </figcaption>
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
                </figure>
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

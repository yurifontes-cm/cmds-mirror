import React from 'react';
import {Statistic} from '@cmds/statistic';

const StatisticPreview = () => (
    <div className="cmds-g-layout-grouping">
        <Statistic
            id="percentage-value"
            label="Delivery rate"
            value={34.312}
        />
        <Statistic
            id="whole-number-value"
            isValuePercentage={false}
            label="Emails sent"
            value={354855.9999}
        />
    </div>
);

export {StatisticPreview};

import React, {useEffect, useState} from 'react';
import {Statistic} from '@cmds/statistic';

const StatisticPreview = () => (
    <div className="cmds-g-layout-grouping">
        <Statistic id="percentage-value" title="Delivery rate" value="34.3%" />
        <Statistic id="whole-number-value" title="Emails sent" value="354,855" />
    </div>
);

export {StatisticPreview};

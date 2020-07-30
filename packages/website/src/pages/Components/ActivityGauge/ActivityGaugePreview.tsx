import React, {useEffect, useState} from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';

const ActivityGaugePreview = () => (
    <ActivityGauge
        comparisonPercentage={40}
        comparisonValue={160009}
        heading="New subscribers"
        id="new-subscribers"
        periodOfTime="30 days"
        statusBadgeResult="reduction"
        statusBadgeStatus="positive"
        statusBadgeValue={4.99}
        value={156608}
        valuePercentage={50}
    />
);

export {ActivityGaugePreview};

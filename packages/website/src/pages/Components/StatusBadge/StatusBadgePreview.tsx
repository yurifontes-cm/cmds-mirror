import React, {useEffect, useState} from 'react';
import {StatusBadge} from '@cmds/status-badge';

const StatusBadgePreview = () => (
    <div className="cmds-g-layout-grouping">
        <StatusBadge data={{value: 0.0}} id="neutral" />
        <StatusBadge data={{value: 2, result: 'growth', status: 'negative'}} id="negative-growth" />
        <StatusBadge data={{value: 8.6, result: 'reduction', status: 'positive'}} id="positive-reduction-value" />
    </div>
);

export {StatusBadgePreview};

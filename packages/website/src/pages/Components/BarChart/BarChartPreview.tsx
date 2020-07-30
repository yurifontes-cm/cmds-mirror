import React, {useEffect, useState} from 'react';
import {BarChart} from '@cmds/bar-chart';

const BarChartPreview = () => (
    <BarChart
        data={[
            {
                id: 'a',
                maxValue: 100,
                value: 90,
            },
            {
                id: 'b',
                maxValue: 1000,
                value: 800,
            },
            {
                id: 'c',
                maxValue: 100,
                value: 5,
            },
            {
                id: 'd',
                maxValue: 100,
                value: 23,
            },
        ]}
    />
);

export {BarChartPreview};

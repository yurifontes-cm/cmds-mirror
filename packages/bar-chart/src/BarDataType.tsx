import React from 'react';

export interface BarData {
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A Bar sparkline bar's maximum value.
     */
    maxValue: number;
    /**
     * A Bar sparkline bar's value.
     */
    value: number;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: BarData) => {
    return <div />
}

export {NoOpComponent};
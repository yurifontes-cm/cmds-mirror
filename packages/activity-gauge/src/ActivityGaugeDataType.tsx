import React from 'react';

export interface ActivityGaugeData {
    /**
     * Numeric value for the component’s rings.
     */
    value: number;
    /**
     * Percentage value for the component’s rings.
     */
    percentage: number;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: ActivityGaugeData) => {
    return <div />
}

export {NoOpComponent};
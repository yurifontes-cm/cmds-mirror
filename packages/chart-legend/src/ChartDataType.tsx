import React from 'react';

export type Shade = '100' | '300' | '500' | '700' | '900';

export interface ChartData {
    /**
     * A value for a legend item which is the name of its data set.
     */
    displayValue: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * The shade of blue for a legend item.
     */
    shade: Shade;
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: ChartData) => {
    return <div />
}

export {NoOpComponent};
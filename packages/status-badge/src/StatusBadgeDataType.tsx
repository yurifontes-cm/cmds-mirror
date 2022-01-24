import React from 'react';

export interface StatusBadgeData {
    /**
     * Numeric value on status badge.
     */
    value?: number;
    /**
     * Result on status badge that determines colour of component.
     */
    result?: 'growth' | 'neutral' | 'reduction';
    /**
     * Status on status badge. Can be empty.
     */
    status?: 'negative' | 'neutral' | 'positive' | 'empty';
}

// This is here so we can force react docgen to generate a type
const NoOpComponent = (props: StatusBadgeData) => {
    return <div />
}

export {NoOpComponent};
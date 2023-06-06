import {StatusBadge} from './StatusBadge';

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

export {StatusBadge};

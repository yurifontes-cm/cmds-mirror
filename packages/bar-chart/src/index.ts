import {BarChart} from './BarChart';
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
export {BarChart};

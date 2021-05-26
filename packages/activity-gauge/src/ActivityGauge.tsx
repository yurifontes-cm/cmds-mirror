import React, {PureComponent} from 'react';
import PropTypes, {number} from 'prop-types';
import classNames from 'classnames';
import './ActivityGauge.scss';
import {Divider} from '@cmds/divider';
import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';

interface CalculateCircle {
    percentage: number;
    radius: number;
}

type CircleData = {
    circumference: number;
    fill: number;
    offset: number;
};

const calculateCircleData = ({percentage, radius}: CalculateCircle): CircleData => {
    const circumference = 2 * Math.PI * radius;
    const fill = percentage / 100;

    return {
        circumference,
        fill,
        offset: circumference * (1 - fill),
    };
};

const appendPercentageSymbol = (num: number) => `${num}%`;

const convertToDecimal = (num: number, decCount: number = 0): number => Number(num.toFixed(decCount));

const formatValuePercentage = (val: number) => convertToDecimal(val, 1);

const percentageValue = (val: number = 0) => appendPercentageSymbol(convertToDecimal(val, 1));

const numberWithCommas = (num: number) => Number(num).toLocaleString();
const formatValue = (val: number, isPercentage: boolean = false) =>
    (isPercentage ? appendPercentageSymbol(convertToDecimal(val, 1)) : numberWithCommas(convertToDecimal(val)));

interface ActivityGaugeData {
    value: number;
    percentage: number;
}

export interface Props {
    /**
     * An array containing `value` and `percentage`, used for displaying the outer circle of the component.
     */
    comparisonDataA: ActivityGaugeData;
    /**
     * An array containing `value` and `percentage`, used for displaying the inner circle of the component.
     */
    comparisonDataB: ActivityGaugeData;
    /**
     * Heading text for the component.
     */
    heading?: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A set time period to compare against, for example: “30 days”.
     */
    periodOfTime?: string;
    /**
     * Allows you to add a [Status badge](/#/status-badge) that appears inside of the component under the `value` of `comparisonDataA`.
     */
    statusBadgeSlot?: React.ReactNode;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string;
    version?: 'legacy' | 'current' | 'next';
}

class ActivityGauge extends PureComponent<Props, {}> {
    render() {
        const {
            comparisonDataA,
            comparisonDataB,
            periodOfTime,
            statusBadgeSlot,
            heading,
            id,
            qaOverride,
            version = 'current',
        } = this.props;

        // We want this to be a whole number greater than 0 and not `undefined`
        const hasSufficientData = Boolean(periodOfTime && comparisonDataA.value && comparisonDataB.value && comparisonDataA.percentage && comparisonDataB.percentage);

        const renderTooltipInfo = hasSufficientData;

        // Calculate SVG `strokeDasharray` and `strokeDashoffset` attributes for outer ring
        const outerCircleData = calculateCircleData({
            percentage: comparisonDataA.percentage,
            radius: 76,
        });

        // Calculate SVG `strokeDasharray` and `strokeDashoffset` attributes for comparison ring
        const innerCircleData = calculateCircleData({
            percentage: comparisonDataB.percentage,
            radius: 68,
        });

        const tooltipId = classNames(
            {
                [`${id}-tip`]: true,
            }
        );

        const ringClassList = classNames(
            {
                'cmds-activity-gauge__ring': true,
                'cmds-activity-gauge__ring--compared-to': Boolean(comparisonDataB.percentage),
            }
        );

        const shadowRing = <circle className="cmds-activity-gauge__ring-meter" cx="80" cy="80" r="76" strokeWidth="8" />;

        const ring = (
            <circle
                className="cmds-activity-gauge__ring-value"
                cx="80"
                cy="80"
                r="76"
                strokeDasharray={outerCircleData.circumference}
                strokeDashoffset={outerCircleData.offset}
                strokeWidth="8"
            />
        );

        const comparisonRing = (
            <svg
                aria-hidden={true}
                className={ringClassList}
                height="144"
                viewBox="0 0 144 144"
                width="144"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle
                    className="cmds-activity-gauge__ring-value"
                    cx="72"
                    cy="72"
                    r="68"
                    strokeDasharray={innerCircleData.circumference}
                    strokeDashoffset={innerCircleData.offset}
                    strokeWidth="8"
                />
            </svg>
        );

        const classList = classNames({
            'cmds-activity-gauge': true,
            [`cmds-activity-gauge--version-${version}`]: true,
            [`qa-${qaOverride}`]: qaOverride,
        })

        return (
            <div className={classList}>
                <h3 className="cmds-activity-gauge__heading">
                    <span className="cmds-g-visuallyhidden">Metrics for: </span>
                    {heading}
                </h3>
                <div className="cmds-activity-gauge__inner">
                    <svg
                        aria-hidden={true}
                        className="cmds-activity-gauge__ring"
                        height="160"
                        viewBox="0 0 160 160"
                        width="160"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {shadowRing}
                        {comparisonDataB.percentage !== undefined && ring}
                    </svg>
                    {Boolean(comparisonDataB.percentage) && comparisonRing}
                    <div className="cmds-activity-gauge__info-wrapper">
                        {renderTooltipInfo ? (
                            <Tooltip
                                tooltipTriggerSlot={
                                    <div className="cmds-activity-gauge__info">
                                        <span className="cmds-activity-gauge__info-value">{percentageValue(comparisonDataA.percentage)}</span>
                                        {statusBadgeSlot}
                                    </div>
                                }
                                tooltipSlot={
                                    <div>
                                        <div className="cmds-activity-gauge__additional-info-label">{heading}</div>
                                        <div className="cmds-activity-gauge__additional-info-value">
                                            <span className="cmds-g-visuallyhidden"> whole number: </span>
                                            {formatValue(comparisonDataA.value)}
                                        </div>
                                        <Divider spacing="small" />
                                        <div className="cmds-activity-gauge__additional-info-condensed">
                                            <div className="cmds-activity-gauge__additional-info-label">Prior {periodOfTime}</div>
                                            <div>
                                                <span className="cmds-g-visuallyhidden">
                                                    {formatValuePercentage(comparisonDataB.percentage)}, in addition, here is the whole number:
                                                </span>
                                                <span className="cmds-activity-gauge__additional-info-value">
                                                    {formatValue(comparisonDataB.value)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                }
                                id={tooltipId}
                                position="right-middle"
                                width={144}
                            />
                        ) : (
                            <span className="cmds-activity-gauge__info">
                                <span className="cmds-g-visuallyhidden">Currently no data available.</span>
                                <span aria-hidden={true} className="cmds-activity-gauge__info-value">
                                    {percentageValue(comparisonDataA.percentage)}
                                </span>
                                <StatusBadge
                                    id={`activity-gauge-neutral-${id}`}
                                    data={{status: 'neutral'}}
                                />
                            </span>
                        )}
                    </div>
                </div>
            </div>
        );
    }
}

export {ActivityGauge};

import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './ActivityGauge.scss';
import {Divider} from '@cmds/divider';
import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';

const I18N = {
    ASSISTIVE_TEXT: {
        METRIC_VALUE: 'Currently no data available.',
        PRIOR: 'Prior',
        SUPPLEMENTARY_METRICS_NUMBER: ' whole number: ',
        SUPPLEMENTARY_METRICS_NUMBER_EXTRA: ', in addition, here is the whole number: ',
    },
    HEADING: 'Metrics for: ',
};

const calculateCircleData = ({percentage, radius}) => {

    const circumference = 2 * Math.PI * radius;
    const fill = percentage / 100;

    return {
        circumference,
        fill,
        offset: circumference * (1 - fill),
    };
};

/**
 * A circular chart with inner rings that visually represents data.
 */
class ActivityGauge extends PureComponent {
    static propTypes = {
        /**
         * A percentage value to compare `valuePercentage` against. Will be rounded up to one decimal place.
         */
        comparisonPercentage: PropTypes.number,
        /**
         * A whole number of `comparisonPercentage`. Will be rounded up with no decimal places, and commas added for thousand separators.
         */
        comparisonValue: PropTypes.number,
        /**
         * Heading text for the component.
         */
        heading: PropTypes.string.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * A set time period to compare against, for example: “30 days”.
         */
        periodOfTime: PropTypes.string,
        /**
         * What type of result should display on the Status badge.
         */
        statusBadgeResult: PropTypes.oneOf([
            'growth',
            'neutral',
            'reduction',
        ]),
        /**
         * What type of change the Status badge result suggests.
         */
        statusBadgeStatus: PropTypes.oneOf([
            'empty',
            'negative',
            'neutral',
            'positive',
        ]),
        /**
         * A value for the Status badge. Will be rounded up to one decimal place.
         */
        statusBadgeValue: PropTypes.number,
        /**
         * A whole number version of `valuePercentage`. Will be rounded up with no decimal places, and commas added for thousand separators.
         */
        value: PropTypes.number,
        /**
         * A percentage value to compare `comparisonPercentage` against. Will be rounded up to one decimal place. If not provided, the
         * component will render in its empty state.
         */
        valuePercentage: PropTypes.number,
    };

    render() {
        const {
            className,
            comparisonPercentage,
            comparisonValue,
            periodOfTime,
            statusBadgeResult,
            statusBadgeStatus,
            statusBadgeValue,
            heading,
            id,
            value,
            valuePercentage,
        } = this.props;

        const appendPercentageSymbol = num => `${num}%`;

        const convertToDecimal = (num, decCount = 0, hasTrailZero = false) => (
            hasTrailZero ? num.toFixed(decCount) : Number(num.toFixed(decCount))
        );

        const formatValuePercentage = val => convertToDecimal(val, 1);
        const percentageValue = (val = 0) => appendPercentageSymbol(convertToDecimal(val, 1));

        const numberWithCommas = num => Number(num).toLocaleString();
        const formatValue = (val, isPercentage = false) => (
            isPercentage ? appendPercentageSymbol(convertToDecimal(val, 1)) : numberWithCommas(convertToDecimal(val))
        );

        const renderTooltipInfo = Boolean(valuePercentage && value && comparisonPercentage && comparisonValue && periodOfTime);

        // Calculate SVG `strokeDasharray` and `strokeDashoffset` attributes for outer ring
        const outerCircleData = calculateCircleData({
            percentage: valuePercentage,
            radius: 76,
        });

        // Calculate SVG `strokeDasharray` and `strokeDashoffset` attributes for comparison ring
        const innerCircleData = calculateCircleData({
            percentage: comparisonPercentage,
            radius: 68,
        });

        const tooltipId = classNames({
            [`${id}-tip`]: true,
        }, className);

        const ringClassList = classNames({
            'cmds-activity-gauge__ring': true,
            'cmds-activity-gauge__ring--compared-to': Boolean(comparisonPercentage),
        }, className);

        const shadowRing = (
            <circle
                className="cmds-activity-gauge__ring-meter"
                cx="80"
                cy="80"
                r="76"
                strokeWidth="8"
            />
        );

        const ring = (
            <circle
                className="cmds-activity-gauge__ring-value"
                cx="80"
                cy="80"
                r="76"
                size="160"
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
                    size="144"
                    strokeDasharray={innerCircleData.circumference}
                    strokeDashoffset={innerCircleData.offset}
                    strokeWidth="8"
                />
            </svg>
        );

        return (
            <div className="cmds-activity-gauge">
                <h3 className="cmds-activity-gauge__heading">
                    <span className="cmds-g-visuallyhidden">
                        {I18N.HEADING}
                    </span>
                    {heading}
                </h3>
                <div className="cmds-activity-gauge__inner">
                    <div className="cmds-activity-gauge__info-wrapper">
                        {
                            renderTooltipInfo ?
                                <Tooltip
                                    id={tooltipId}
                                    position="right-middle"
                                    width={144}
                                >
                                    <div className="cmds-activity-gauge__info">
                                        <span className="cmds-activity-gauge__info-value">
                                            {percentageValue(valuePercentage, true)}
                                        </span>
                                        <StatusBadge
                                            badgeValue={statusBadgeValue}
                                            result={statusBadgeResult}
                                            status={statusBadgeStatus}
                                        />
                                    </div>
                                    <div>
                                        <div className="cmds-activity-gauge__additional-info-label">
                                            {heading}
                                        </div>
                                        <div className="cmds-activity-gauge__additional-info-value">
                                            <span className="cmds-g-visuallyhidden">
                                                {I18N.SUPPLEMENTARY_METRICS_NUMBER}
                                            </span>
                                            {formatValue(value)}
                                        </div>
                                        <Divider spacing="small" />
                                        <div className="cmds-activity-gauge__additional-info-condensed">
                                            <div className="cmds-activity-gauge__additional-info-label">
                                                {I18N.ASSISTIVE_TEXT.PRIOR} {periodOfTime}
                                            </div>
                                            <div>
                                                <span className="cmds-g-visuallyhidden">
                                                    {formatValuePercentage(comparisonPercentage, true)}
                                                    {I18N.ASSISTIVE_TEXT.SUPPLEMENTARY_METRICS_NUMBER_EXTRA}
                                                </span>
                                                <span className="cmds-activity-gauge__additional-info-value">
                                                    {formatValue(comparisonValue)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Tooltip> :
                                <span className="cmds-activity-gauge__info">
                                    <span className="cmds-g-visuallyhidden">
                                        {I18N.ASSISTIVE_TEXT.METRIC_VALUE}
                                    </span>
                                    <span
                                        aria-hidden={true}
                                        className="cmds-activity-gauge__info-value"
                                    >
                                        {percentageValue(valuePercentage, true)}
                                    </span>
                                    <StatusBadge status="neutral" />
                                </span>
                        }
                    </div>
                    <svg
                        aria-hidden={true}
                        className="cmds-activity-gauge__ring"
                        height="160"
                        viewBox="0 0 160 160"
                        width="160"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {shadowRing}
                        {(comparisonPercentage !== undefined) && ring}
                    </svg>
                    {Boolean(comparisonPercentage) && comparisonRing}
                </div>
            </div>
        );
    }
}

export {ActivityGauge};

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

/**
 * A circular chart with inner rings that visually represents data.
 */
class ActivityGauge extends PureComponent {
    static propTypes = {
        /**
         * A percentage value to compare `value` against. Will be rounded up to one decimal place.
         */
        comparisonPercentage: PropTypes.string,
        /**
         * A whole number of `comparisonPercentage`. Will be rounded up with no decimal places, and commas added for thousand separators.
         */
        comparisonValue: PropTypes.number,
        /**
         * Heading text for the component.
         */
        heading: PropTypes.string.isRequired,
        /**
         * A unique identifier for the the component.
         */
        id: PropTypes.string,
        /**
         * A set time period to compare against, for example: “30 days”.
         */
        periodOfTime: PropTypes.string,
        /**
         * What type of result should display on the Status badge.
         */
        statusBadgeResult: PropTypes.oneOf([
            'growth',
            'reduction',
        ]),
        /**
         * What type of change the Status badge result suggests.
         */
        statusBadgeStatus: PropTypes.oneOf([
            'negative',
            'neutral',
            'positive',
        ]),
        /**
         * A value for the Status badge inside the component. Will be rounded up to one decimal place.
         */
        statusBadgeValue: PropTypes.number,
        /**
         * A whole number version of `value`. Will be rounded up with no decimal places, and commas added for thousand separators.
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
            valuePercentage,
            value,
        } = this.props;

        const appendPercentageSymbol = num => `${num}%`;

        const tooltipId = classNames({
            [`${id}-tip`]: true,
        }, className);

        const decimalCount = (num, decCount = 0, hasTrailZero = false) => (
            hasTrailZero ? num.toFixed(decCount) : Number(num.toFixed(decCount))
        );

        const formatValuePercentage = val => decimalCount(val, 1);
        const percentageValue = val => appendPercentageSymbol(decimalCount(val, 1));

        const numberWithCommas = num => Number(num).toLocaleString();
        const formatValue = (val, isPercentage = false) => (
            isPercentage ? appendPercentageSymbol(decimalCount(val, decimalCount.one)) : numberWithCommas(decimalCount(val))
        );

        const ringClassList = classNames({
            'cmds-activity-gauge__ring': true,
            'cmds-activity-gauge__ring--compared-to': Boolean(comparisonPercentage),
        }, className);

        // Calculate the SVG `strokeDasharray` and `strokeDashoffset` attributes
        const fill = valuePercentage / 100;
        const circumference = 2 * Math.PI * 76;
        const offset = circumference * (1 - fill);
        const comparisonFill = comparisonPercentage / 100;
        const comparisonCircumference = 2 * Math.PI * 68;
        const comparisonOffset = comparisonCircumference * (1 - comparisonFill);

        const renderSupplementaryMetrics = Boolean(valuePercentage && value && comparisonPercentage && comparisonValue && periodOfTime);


        return (
            <div className="cmds-activity-gauge">
                <h3 className="cmds-activity-gauge__heading">
                    <span className="cmds-g-visuallyhidden">
                        {I18N.HEADING}
                    </span>
                    {heading}
                </h3>
                <div className="cmds-activity-gauge__inner">
                    <div className="cmds-activity-gauge__metric">
                        {
                            renderSupplementaryMetrics ?
                                <Tooltip
                                    id={tooltipId}
                                    position="right-middle"
                                    width={144}
                                >
                                    <div className="cmds-activity-gauge__metric-inner">
                                        {
                                            valuePercentage ?
                                                <span className="cmds-activity-gauge__metric-value">
                                                    {percentageValue(valuePercentage, true)}
                                                </span> :
                                                <span>
                                                    <span className="cmds-g-visuallyhidden">
                                                        {I18N.ASSISTIVE_TEXT.METRIC_VALUE}
                                                    </span>
                                                    <span
                                                        aria-hidden={true}
                                                        className="cmds-activity-gauge__metric-value"
                                                    >
                                                        {percentageValue(0, true)}
                                                    </span>
                                                </span>
                                        }
                                        <StatusBadge
                                            result={statusBadgeResult}
                                            status={statusBadgeStatus ? statusBadgeStatus : 'neutral'}
                                            value={statusBadgeValue ? statusBadgeValue : null}
                                        />
                                    </div>
                                    <div>
                                        <div className="cmds-activity-gauge__supplementary-metric-label">
                                            {heading}
                                        </div>
                                        <div className="cmds-activity-gauge__supplementary-metric-value">
                                            <span className="cmds-g-visuallyhidden">
                                                {I18N.SUPPLEMENTARY_METRICS_NUMBER}
                                            </span>
                                            {formatValue(value)}
                                        </div>
                                        <Divider spacing="small" />
                                        <div className="cmds-activity-gauge__supplementary-metric-condensed">
                                            <div className="cmds-activity-gauge__supplementary-metric-label">
                                                {I18N.ASSISTIVE_TEXT.PRIOR} {periodOfTime}
                                            </div>
                                            <div>
                                                <span className="cmds-g-visuallyhidden">
                                                    {formatValuePercentage(comparisonPercentage, true)}
                                                    {I18N.ASSISTIVE_TEXT.SUPPLEMENTARY_METRICS_NUMBER_EXTRA}
                                                </span>
                                                <span className="cmds-activity-gauge__supplementary-metric-value">
                                                    {formatValue(comparisonValue)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Tooltip> :
                                <span className="cmds-activity-gauge__metric-inner">
                                    {
                                        valuePercentage ?
                                            <span className="cmds-activity-gauge__metric-value">
                                                {formatValuePercentage(valuePercentage)}
                                            </span> :
                                            <span>
                                                <span className="cmds-g-visuallyhidden">
                                                    {I18N.ASSISTIVE_TEXT.METRIC_VALUE}
                                                </span>
                                                <span
                                                    aria-hidden={true}
                                                    className="cmds-activity-gauge__metric-value"
                                                >
                                                    {percentageValue(0)}
                                                </span>
                                            </span>
                                    }
                                    <StatusBadge
                                        result={statusBadgeResult}
                                        status={statusBadgeStatus ? statusBadgeStatus : 'neutral'}
                                        value={statusBadgeValue ? statusBadgeValue : null}
                                    />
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
                        <circle
                            className="cmds-activity-gauge__ring-meter"
                            cx="80"
                            cy="80"
                            r="76"
                            strokeWidth="8"
                        />
                        {
                            comparisonPercentage &&
                                <circle
                                    className="cmds-activity-gauge__ring-value"
                                    cx="80"
                                    cy="80"
                                    r="76"
                                    size="160"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={offset}
                                    strokeWidth="8"
                                />
                        }
                    </svg>
                    {
                        Boolean(comparisonPercentage) &&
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
                                    strokeDasharray={comparisonCircumference}
                                    strokeDashoffset={comparisonOffset}
                                    strokeWidth="8"
                                />
                            </svg>
                    }
                </div>
            </div>
        )
    }
};

export { ActivityGauge };

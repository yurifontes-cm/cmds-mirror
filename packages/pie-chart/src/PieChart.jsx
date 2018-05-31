import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './PieChart.scss';
import {Tooltip} from '@cmds/tooltip';

const I18N = {
    ASSISTIVE_TEXT: {
        PRIOR: 'Prior',
        SUPPLEMENTARY_METRICS_NUMBER: ' whole number: ',
        SUPPLEMENTARY_METRICS_NUMBER_EXTRA: ', in addition, here is the whole number: ',
    },
    HEADING: 'Metrics for: ',
};

/**
 * A circular chart that visually represents data.
 */
class PieChart extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * A percentage value to compare `value` against. The value is formatted to be fixed to one decimal place rounding up if necessary.
         */
        comparedToValue: PropTypes.number,
        /**
         * A whole number version of `comparedToValue`. The value is formatted to have commas as thousand separators and all decimals are
         * removed rounding up if necessary.
         */
        comparedToValueWhole: PropTypes.number,
        /**
         * A set time period to compare against, for example: "30 days".
         */
        comparingRange: PropTypes.string,
        id: PropTypes.string,
        /**
         * Makes a [Badge growth attrition](/badge-growth-attrition) component be in either a "positive attrition/growth" state, a "negative
         * attrition/growth" state, a "neutral" state, or a "empty" state.
         */
        growthAttritionState: PropTypes.string,
        /**
         * A percentage value for the growth or attrition over a set time period. The value is formatted to be fixed to one decimal place
         * rounding up if necessary.
         */
        growthAttritionValue: PropTypes.number,
        /**
         * The heading text, which clearly describes an activity gauge.
         */
        heading: PropTypes.string.isRequired,
        /**
         * A percentage value to compare `comparedToValue` against. The value is formatted to be fixed to one decimal place rounding up if
         * necessary. Not providing a `value` makes the component render in its empty state.
         */
        value: PropTypes.number,
        /**
         * A whole number version of `value`. The value is formatted to have commas as thousand separators and all decimals are removed
         * rounding up if necessary.
         */
        valueWhole: PropTypes.number,
    };

    render() {
        const {
            children,
            className,
            comparedToValue,
            comparedToValueWhole,
            comparingRange,
            growthAttritionState,
            growthAttritionValue,
            heading,
            id,
            value,
            valueWhole,
        } = this.props;

        const tooltipId = classNames({
            [`${id}-tip`]: true,
        }, className);

        const decimalCount = (num, decCount = 0, hasTrailZero = false) => (
            hasTrailZero ? num.toFixed(decCount) : Number(num.toFixed(decCount))
        );

        const formatValue = val => decimalCount(val, 1);

        const numberWithCommas = num => Number(num).toLocaleString();
        const formatValueWhole = (val, isPercentage = false) => (
            isPercentage ? appendPercentageSign(decimalCount(val, DECIMAL_COUNT.one)) : numberWithCommas(decimalCount(val))
        );

        const classList = classNames({
            'cmds-pie-chart': true,
        }, className);

        const dialClassList = classNames({
            'cmds-pie-chart__dial': true,
            'cmds-pie-chart__dial--compared-to': Boolean(comparedToValue),
        }, className);

        // Calculate the SVG `strokeDasharray` and `strokeDashoffset` attributes
        const fill = value / 100;
        const circumference = 2 * Math.PI * 76;
        const offset = circumference * (1 - fill);
        const comparisonFill = comparedToValue / 100;
        const comparisonCircumference = 2 * Math.PI * 68;
        const comparisonOffset = comparisonCircumference * (1 - comparisonFill);

        const metric = {children};

        const renderSupplementaryMetrics = Boolean(value && valueWhole && comparedToValue && comparedToValueWhole && comparingRange);

        // const supplementaryMetrics = renderSupplementaryMetrics && (
        //     <SupplementaryMetrics
        //         classNameBase={classNameBase}
        //         comparedToValue={comparedToValue}
        //         comparedToValueWhole={comparedToValueWhole}
        //         comparingRange={comparingRange}
        //         value={valueWhole}
        //         valueName={heading}
        //     />
        // );

        return (
            <div className={classList}>
                <h3 className="cmds-pie-chart__heading">
                    <span className="cmds-g-visuallyhidden">
                        {I18N.HEADING}
                    </span>
                    {heading}
                </h3>
                <div className="cmds-pie-chart__inner">
                    <div className="cmds-pie-chart__metric">
                        {
                            renderSupplementaryMetrics ?
                                <Tooltip
                                    cssControlled={false}
                                    id={tooltipId}
                                    isActive="true"
                                    position="right-middle"
                                >
                                    <p>test</p>
                                    <div>
                                        <div className="cmds-pie-chart__supplementary-metric-label">
                                            {heading}
                                        </div>
                                        <div className="cmds-pie-chart__supplementary-metric-value">
                                            <span className="cmds-g-visuallyhidden">
                                                {I18N.SUPPLEMENTARY_METRICS_NUMBER}
                                            </span>
                                            {formatValueWhole(valueWhole)}
                                        </div>
                                        <hr />
                                        <div className="cmds-pie-chart__supplementary-metric-condensed">
                                            <div className="cmds-pie-chart__supplementary-metric-label">
                                                {I18N.ASSISTIVE_TEXT.PRIOR} {comparingRange}
                                            </div>
                                            <div>
                                                <span className="cmds-g-visuallyhidden">
                                                    {formatValue(comparedToValue, true)}
                                                    {I18N.ASSISTIVE_TEXT.SUPPLEMENTARY_METRICS_NUMBER_EXTRA}
                                                </span>
                                                <span className="cmds-pie-chart__supplementary-metric-value">
                                                    {formatValueWhole(comparedToValueWhole)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Tooltip> :
                                metric
                        }
                    </div>

                    <svg
                        aria-hidden={true}
                        className="cmds-pie-chart__dial"
                        height="160"
                        viewBox="0 0 160 160"
                        width="160"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle
                            className="cmds-pie-chart__dial-meter"
                            cx="80"
                            cy="80"
                            r="76"
                            strokeWidth="8"
                        />
                        <circle
                            className="cmds-pie-chart__dial-value"
                            cx="80"
                            cy="80"
                            r="76"
                            size="160"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            strokeWidth="8"
                        />
                    </svg>
                    {
                        Boolean(comparedToValue) &&
                            <svg
                                aria-hidden={true}
                                className={dialClassList}
                                height="144"
                                viewBox="0 0 144 144"
                                width="144"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <circle
                                    className="cmds-pie-chart__dial-value"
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

export { PieChart };

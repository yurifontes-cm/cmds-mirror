import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Statistic.scss';
import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';

const I18N = {
    ASSISTIVE_TEXT: {
        STATISTIC_HEADING: 'Metric for: ',
        STATISTIC_VALUE: 'Currently no data available.'
    }
};

interface Props {
    className?: string;
    id: string;
    isEmpty: boolean;
    isValuePercentage: boolean;
    label: string;
    labelDescription?: React.ReactNode;
    statusBadgeResult?: 'growth' | 'neutral' | 'reduction';
    statusBadgeStatus?: 'empty' | 'negative' | 'neutral' | 'positive';
    statusBadgeValue?: number;
    supplementaryLabel?: string;
    supplementaryValue?: number;
    value?: number;
}

const numberWithCommas = (num: number) => Number(num).toLocaleString();

const appendPercentageSymbol = (num: number): string => `${num}%`;

const convertToDecimal = (num: number, decCount: number = 0) => {
    return Number(num.toFixed(decCount));
};

const formatValue = (value: number, type: boolean) =>
    type ? appendPercentageSymbol(convertToDecimal(value, 1)) : numberWithCommas(convertToDecimal(value));

/**
 * The Statistic component displays a statistic with a label, optional subtext,
 * and optional inclusion of the [Status badge](/#/status-badge).
 */
class Statistic extends PureComponent<Props> {
    static propTypes = {
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the state is empty (will display no numeric value).
         */
        isEmpty: PropTypes.bool,
        /**
         * Makes a statistic be a percentage, if `false` it will be a whole number.
         */
        isValuePercentage: PropTypes.bool,
        /**
         * A label for the type of statistic this is, e.g. **Bounce rate**.
         */
        label: PropTypes.string.isRequired,
        /**
         * A description of the label, rendered in a [Tooltip](/#/tooltip) component.
         */
        labelDescription: PropTypes.node,
        /**
         * What type of result should display on the Status badge.
         */
        statusBadgeResult: PropTypes.oneOf(['growth', 'neutral', 'reduction']),
        /**
         * What type of change the Status badge result suggests.
         */
        statusBadgeStatus: PropTypes.oneOf(['empty', 'negative', 'neutral', 'positive']),
        /**
         * A value for the Status badge. Will be rounded up to one decimal place.
         */
        statusBadgeValue: PropTypes.number,
        /**
         * A shorter, often past tense, version of the `label`, e.g. **bounced**. Only applicable when `isValuePercentage` is `true`.
         */
        supplementaryLabel: PropTypes.string,
        /**
         * A whole number version of a percentage statistic, used when `isValuePercentage` is `true`.
         * The value is formatted to have commas as
         * thousand separators and is rounded up to no decimal places.
         */
        supplementaryValue: PropTypes.number,
        /**
         * A value for the statistic, e.g. **2.3**, or **345,450**, or **6**.
         * A percentage value is rounded up to one decimal place. A whole
         * number value has commas as thousand separators with no decimals and will be rounded up if necessary.
         * Not providing a `value` makes
         * the component render in its empty state.
         */
        value: PropTypes.number
    };

    static defaultProps = {
        isEmpty: false,
        isValuePercentage: true
    };

    render() {
        const {
            className,
            id,
            isEmpty,
            isValuePercentage,
            label,
            labelDescription,
            statusBadgeResult,
            statusBadgeStatus,
            statusBadgeValue,
            supplementaryLabel,
            supplementaryValue,
            value
        } = this.props;

        const classList = classNames(
            {
                'cmds-statistic': true,
                'cmds-statistic--empty': isEmpty
            },
            className
        );

        return (
            <div className={classList}>
                {labelDescription ? (
                    <Tooltip id={`${id}-tip`} position="top-center">
                        <strong className="cmds-statistic__label">
                            <span className="cmds-g-visuallyhidden">{I18N.ASSISTIVE_TEXT.STATISTIC_HEADING}</span>
                            {label}
                        </strong>
                        <div>{labelDescription}</div>
                    </Tooltip>
                ) : (
                    <strong className="cmds-statistic__label">
                        <span className="cmds-g-visuallyhidden">{I18N.ASSISTIVE_TEXT.STATISTIC_HEADING}</span>
                        {label}
                    </strong>
                )}
                <div className="cmds-statistic__value-wrapper">
                    <span className="cmds-statistic__value">
                        {isEmpty && (
                            <span>
                                <span className="cmds-g-visuallyhidden">No results at this time</span>
                                <span aria-hidden={true}>—</span>
                            </span>
                        )}
                        {value ? formatValue(value, isValuePercentage) : null}
                        {!value && !isEmpty && (
                            <span>
                                <span className="cmds-g-visuallyhidden">{I18N.ASSISTIVE_TEXT.STATISTIC_VALUE}</span>
                                <span aria-hidden={true}>{formatValue(0, isValuePercentage)}</span>
                            </span>
                        )}
                    </span>
                    {statusBadgeStatus ? (
                        <StatusBadge badgeValue={statusBadgeValue} id={id} result={statusBadgeResult} status={statusBadgeStatus} />
                    ) : null}
                </div>
                {Boolean(supplementaryLabel) && isValuePercentage && (
                    <p className="cmds-statistic__supplementary-label">
                        {supplementaryValue ? (
                            <span>
                                {numberWithCommas(convertToDecimal(supplementaryValue))} {supplementaryLabel}
                            </span>
                        ) : (
                            <span>0 {supplementaryLabel}</span>
                        )}
                    </p>
                )}
            </div>
        );
    }
}

export {Statistic};

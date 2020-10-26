import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Statistic.scss';

const I18N = {
    ASSISTIVE_TEXT: {
        STATISTIC_HEADING: 'Metric for: ',
        STATISTIC_VALUE: 'Currently no data available.',
    },
};

interface Props {
    connectRight?: React.ReactNode | React.ReactNode[];
    id: string;
    isEmpty: boolean;
    isValuePercentage?: boolean;
    label: React.ReactNode;
    supplementaryText?: React.ReactNode;
    value?: number;
}

const numberWithCommas = (num: number) => Number(num).toLocaleString();

const appendPercentageSymbol = (num: number): string => `${num}%`;

const convertToDecimal = (num: number, decCount: number = 0) => {
    return Number(num.toFixed(decCount));
};

const formatValue = (value: number, type: boolean | undefined) =>
    (type ? appendPercentageSymbol(convertToDecimal(value, 1)) : numberWithCommas(convertToDecimal(value)));

class Statistic extends PureComponent<Props> {
    static propTypes = {
        /**
         * Allows you to add a [Status badge](/#/status-badge) that appears to the right of `value`.
         */
        connectRight: PropTypes.node,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the state is empty (will display no numeric value).
         */
        isEmpty: PropTypes.bool,
        /**
         * Signals if the statistic will show a percentage symbol after the `value`.
         *
         * Requirements:
         * - `value` must be defined
         */
        isValuePercentage: PropTypes.bool,
        /**
         * A label describing the statistic.
         */
        label: PropTypes.string.isRequired,
        /**
         * Supplementary text that displays at the bottom of the component.
         *
         * Requirements:
         * - `isValuePercentage={true}`
         */
        supplementaryText: PropTypes.string,
        /**
         * A value for the statistic. A percentage value is rounded up to one decimal place. A whole
         * number value has commas as thousand separators, no decimals, and will be rounded up.
         */
        value: PropTypes.number,
    };

    static defaultProps = {
        isEmpty: false,
        isValuePercentage: true,
    };

    render() {
        const {
            connectRight,
            id,
            isEmpty,
            isValuePercentage,
            label,
            supplementaryText,
            value,
        } = this.props;

        const classList = classNames(
            {
                'cmds-statistic': true,
                'cmds-statistic--empty': isEmpty,
            }
        );

        const showEmptyState = (
            <span>
                <span className="cmds-g-visuallyhidden">No results at this time</span>
                <span aria-hidden={true}>—</span>
            </span>
        );

        const showValueOutput = (val: number | undefined, isValPercentage: boolean | undefined) => {
            const zeroValueOutput = (
                <span>
                    <span className="cmds-g-visuallyhidden">{I18N.ASSISTIVE_TEXT.STATISTIC_VALUE}</span>
                    <span aria-hidden={true}>{formatValue(0, isValPercentage)}</span>
                </span>
            );

            return val ? formatValue(val, isValPercentage) : zeroValueOutput;
        }

        return (
            <div className={classList}>
                <strong className="cmds-statistic__label">
                    <span className="cmds-g-visuallyhidden">{I18N.ASSISTIVE_TEXT.STATISTIC_HEADING}</span>
                    {label}
                </strong>
                <div className="cmds-statistic__value-wrapper">
                    <span className="cmds-statistic__value">
                        {isEmpty ? showEmptyState : showValueOutput(value, isValuePercentage)}
                    </span>
                    {connectRight}
                </div>
                {isValuePercentage && (
                    <p className="cmds-statistic__supplementary-label">{supplementaryText}</p>
                )}
            </div>
        );
    }
}

export {Statistic};

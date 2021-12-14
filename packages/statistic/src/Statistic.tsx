import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Statistic.scss';

interface Props {
    connectRight?: React.ReactNode | React.ReactNode[];
    id: string;
    indicatorColor: string;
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
         * A color for the indicator. If left undefined, the indicator will not display.
         */
        indicatorColor: PropTypes.string,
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
        label: PropTypes.string,
        /**
         * Supplementary text that displays at the bottom of the component.
         */
        supplementaryText: PropTypes.node,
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
            indicatorColor,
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
                'cmds-statistic--has-indicator': indicatorColor,
            }
        );

        const showEmptyState = (
            <span>
                <span aria-hidden={true}>—</span>
            </span>
        );

        const showValueOutput = (val: number | undefined, isValPercentage: boolean | undefined) => {
            const zeroValueOutput = (
                <span>
                    <span aria-hidden={true}>{formatValue(0, isValPercentage)}</span>
                </span>
            );

            return val ? formatValue(val, isValPercentage) : zeroValueOutput;
        }

        return (
            <div className={classList}>
                {indicatorColor && (
                    <div className="cmds-statistic__indicator" style={{backgroundColor: indicatorColor}}></div>
                )}
                <div>
                    {label && (
                        <strong className="cmds-statistic__label">
                            {label}
                        </strong>
                    )}
                    <div className="cmds-statistic__value-wrapper">
                        <span className="cmds-statistic__value">
                            {isEmpty ? showEmptyState : showValueOutput(value, isValuePercentage)}
                        </span>
                        {connectRight}
                    </div>
                    {supplementaryText && (
                        <div className="cmds-statistic__supplementary-label">{supplementaryText}</div>
                    )}
                </div>
            </div>
        );
    }
}

export {Statistic};

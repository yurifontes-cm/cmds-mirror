import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './StatusBadge.scss';
import {Tooltip} from '@cmds/tooltip';
import {isNil} from '@cm-utils/is-nil';

const STATUS_SYMBOL = {
    reduction: '–',
    neutral: '—',
    growth: '+',
};

const CHANGE_TEXT = {
    negative: 'negative',
    neutral: 'no',
    positive: 'positive',
};

// This function rounds up if necessary, and adds a trailing zero if there isn’t one.
// e.g. A `value` of {4.99} will display “5.0”.
const formatValue = num => (Math.abs(num)).toFixed(1);

/**
 * A label that displays positive or negative status with the option for a numeric value.
 */
class StatusBadge extends PureComponent {
    static propTypes = {
        /**
         * What type of change the result suggests.
         */
        result: PropTypes.oneOf([
            'growth',
            'reduction',
        ]),
        /**
         * What type of change the result suggests.
         */
        status: PropTypes.oneOf([
            'negative',
            'neutral',
            'positive',
        ]),
        /**
         * The value of the growth or reduction, if any.
         */
        value: PropTypes.number,
    };

    static defaultProps = {
        status: 'neutral',
    };

    render() {
        const {
            result = 'neutral',
            status,
            value,
        } = this.props;

        const valueDefined = !isNil(value);

        return (
            <strong
                className={classNames({
                    'cmds-status-badge': true,
                    [`cmds-status-badge--${status}`]: true,
                    'cmds-status-badge--empty': !valueDefined,
                })}
            >
                {valueDefined ? (
                    <span aria-hidden="true"
                        className="cmds-status-badge__inner"
                    >
                        <span className="cmds-g-visuallyhidden">{CHANGE_TEXT[status]} change</span>
                        <span aria-hidden="true">{STATUS_SYMBOL[result]}</span>
                        <span>{formatValue(value)}%</span>
                    </span>
                ) : (
                    <Tooltip
                        id="help-tip"
                        position="right-middle"
                    >
                        <span aria-hidden="true"
                            className="cmds-status-badge__inner"
                        >
                            <span>{STATUS_SYMBOL[result]}</span>
                        </span>
                        <div>Not enough data to compare</div>
                    </Tooltip>
                )}
            </strong>
        );
    }
}

export {StatusBadge};
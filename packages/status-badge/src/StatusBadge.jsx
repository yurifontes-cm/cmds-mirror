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
         * The value of the growth or reduction, if any.
         */
        badgeValue: PropTypes.number,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * What type of change the result suggests.
         */
        result: PropTypes.oneOf([
            'growth',
            'neutral',
            'reduction',
        ]),
        /**
         * What type of change the result suggests.
         */
        status: PropTypes.oneOf([
            'empty',
            'negative',
            'neutral',
            'positive',
        ]),
        /**
         * Specifies the position of the tooltip inside the component (displays when there is no `badgeValue`). Defaults to `right-middle`.
         */
        tooltipPosition: PropTypes.oneOf([
            'bottom-center',
            'bottom-left',
            'bottom-right',
            'left-middle',
            'right-middle',
            'top-center',
            'top-left',
            'top-right',
        ]),
    };

    static defaultProps = {
        result: 'neutral',
        status: 'empty',
        tooltipPosition: 'right-middle',
    };

    render() {
        const {
            badgeValue,
            id,
            result,
            status,
            tooltipPosition,
        } = this.props;

        const valueDefined = !isNil(badgeValue);

        return (
            <strong
                className={classNames({
                    'cmds-status-badge': true,
                    [`cmds-status-badge--${status}`]: true,
                    'cmds-status-badge--empty': !valueDefined && ({status} !== 'empty'),
                })}
            >
                {valueDefined ? (
                    <span aria-hidden="true"
                        className="cmds-status-badge__inner"
                    >
                        <span className="cmds-g-visuallyhidden">{CHANGE_TEXT[status]} change</span>
                        <span aria-hidden="true">{STATUS_SYMBOL[result]}</span>
                        <span>{formatValue(badgeValue)}%</span>
                    </span>
                ) : (
                    <Tooltip
                        id={id}
                        position={tooltipPosition}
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

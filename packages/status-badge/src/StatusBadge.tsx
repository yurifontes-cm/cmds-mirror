import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './StatusBadge.scss';
import {Tooltip} from '@cmds/tooltip';
import {isNil} from '@cm-utils/is-nil';

interface ChangeDictionary {
    [key: string]: string;
}

const STATUS_SYMBOL: ChangeDictionary = {
    reduction: '–',
    neutral: '—',
    growth: '+',
};

const CHANGE_TEXT: ChangeDictionary = {
    negative: 'negative',
    neutral: 'no',
    positive: 'positive',
};

// This function rounds up if necessary, and adds a trailing zero if there isn’t one.
// e.g. A `value` of {4.99} will display “5.0”.
const formatValue = (num: number) => (Math.abs(num)).toFixed(1);

type Position = 'bottom-center' | 'bottom-left' | 'bottom-right' | 'left-middle' | 'right-middle' | 'top-center' | 'top-left' | 'top-right';

interface StatusBadgeData {
    /**
     * Numeric value on status badge.
     */
    value?: number;
    /**
     * Result on status badge that determines colour of component.
     */
    result?: 'growth' | 'neutral' | 'reduction';
    /**
     * Status on status badge. Can be empty.
     */
    status?: 'negative' | 'neutral' | 'positive' | 'empty';
}

interface Props {
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A Status badge’s data as an array containing `value`, `result` and `status`.
     */
    data?: StatusBadgeData;
    /**
     * Specifies the position of the tooltip inside the component. Defaults to `right-middle`.
     */
    tooltipPosition?: Position;
}

class StatusBadge extends PureComponent<Props> {
    render() {
        const {
            data,
            id,
            tooltipPosition,
        } = this.props;

        const dataBadgeOutput = (badgeData: StatusBadgeData) => {
            const {value, result, status} = badgeData;

            const isDataValueDefined = !isNil(value);

            const showBadgeStatus = (badgeStatus: string) => {
                return CHANGE_TEXT[badgeStatus] + ' change';
            }

            return (
                <strong
                    className={classNames({
                        'cmds-status-badge': true,
                        [`cmds-status-badge--${status}`]: status,
                        'cmds-status-badge--empty': !isDataValueDefined,
                    })}
                >
                    {isDataValueDefined ? (
                        <span
                            aria-hidden="true"
                            className="cmds-status-badge__inner"
                        >
                            <span className="cmds-g-visuallyhidden">{status && showBadgeStatus(status)}</span>
                            <span aria-hidden="true">{STATUS_SYMBOL[result ? result : 'neutral']}</span>
                            <span>{formatValue(Number(value))}%</span>
                        </span>
                    ) : (
                        <Tooltip
                            id={id}
                            position={tooltipPosition || 'right-middle'}
                            tooltipTriggerSlot={
                                <span
                                    aria-hidden="true"
                                    className="cmds-status-badge__inner"
                                >
                                    <span>{STATUS_SYMBOL[result ? result : 'neutral']}</span>
                                </span>
                            }
                            tooltipSlot={<div>Not enough data to compare</div>}
                        />
                    )}
                </strong>
            );
        }

        const emptyBadgeOutput = (
            <div className="cmds-status-badge cmds-status-badge--empty">
                <Tooltip
                    id={id}
                    position={tooltipPosition || 'right-middle'}
                    tooltipTriggerSlot={
                        <span
                            aria-hidden="true"
                            className="cmds-status-badge__inner"
                        >
                            <span>{STATUS_SYMBOL.neutral}</span>
                        </span>
                    }
                    tooltipSlot={<div>Not enough data to compare</div>}
                />
            </div>
        );

        return (data ? dataBadgeOutput(data) : emptyBadgeOutput);
    }
}

export {StatusBadge};

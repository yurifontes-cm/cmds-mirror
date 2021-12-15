import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Statistic.scss';

interface Props {
    /**
     * Allows you to add a [Status badge](/#/status-badge) that appears to the right of `value`.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A hex color for the indicator. If left undefined, the indicator will not display.
     */
    indicatorColor: string;
    /**
     * Signals if the state is empty (will display no numeric value).
     */
    isEmpty: boolean;
    /**
     * A title slot above the value.
     */
    title?: React.ReactNode;
    /**
     * A description slot below the value.
     */
    description?: React.ReactNode;
    /**
     * A value for the statistic. Numbers should be [comma delineated](/#/writing/numbers) and rounded up
     * where necessary. Percentage values should be rounded up to one decimal place.
     */
    value?: string;
}

const Statistic = ({
    connectRight,
    id,
    indicatorColor,
    isEmpty = false,
    title,
    description,
    value,
}: Props) => {
    const classList = classNames(
        {
            'cmds-statistic': true,
            'cmds-statistic--empty': isEmpty,
            'cmds-statistic--has-indicator': indicatorColor,
        }
    );

    const getValueOutput = () => {
        if (isEmpty) {
            return (
                <span aria-hidden={true}>—</span>
            );
        }

        if (value) {
            return value;
        }

        return (
            <span aria-hidden={true}>0</span>
        );
    }

    return (
        <div className={classList}>
            {indicatorColor && (
                <div className="cmds-statistic__indicator" style={{backgroundColor: indicatorColor}}></div>
            )}
            <div>
                {title && (
                    <div className="cmds-statistic__title">
                        {title}
                    </div>
                )}
                <div className="cmds-statistic__value-wrapper">
                    <span className="cmds-statistic__value">
                        {getValueOutput()}
                    </span>
                    {connectRight}
                </div>
                {description && (
                    <div className="cmds-statistic__description">{description}</div>
                )}
            </div>
        </div>
    );
}

export {Statistic};

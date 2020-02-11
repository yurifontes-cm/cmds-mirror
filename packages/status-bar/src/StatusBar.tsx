import React from 'react';
import classNames from 'classnames';
import './StatusBar.scss';

interface StatusBarProps {
    /** Indicates the status ranged between 1 and 3. */
    status: number;
}
/**
 * StatusBar shows the status level by filling up the color of 3 leveled bar.
 */
const StatusBar = ({status}: StatusBarProps) => {
    return (
        <div
            className={classNames({
                'c-status-bar': true,
                [`c-status-bar--${status}`]: true,
            })}>
            <div className="c-status-bar__inner" />
        </div>
    );
};

export {StatusBar};

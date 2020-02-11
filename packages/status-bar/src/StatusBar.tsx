import React from 'react';
import classNames from 'classnames';
import './StatusBar.scss';

interface StatusBarProps {
    /** Indicates the status ranged between 1 and 3. */
    level: number;
}

/**
 * StatusBar shows the status level by filling up the color of 3 leveled bar.
 */
const StatusBar = ({level}: StatusBarProps) => {
    return (
        <div
            className={classNames({
                'c-status-bar': true,
                [`c-status-bar--${level}`]: true,
            })}>
            <div className="c-status-bar__inner" />
        </div>
    );
};

export {StatusBar};

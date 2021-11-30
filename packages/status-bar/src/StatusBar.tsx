import React from 'react';
import classNames from 'classnames';
import './StatusBar.scss';

interface StatusBarProps {
    /** The level of the Status bar. Should be either `1`, `2`, or `3`. */
    level: 1 | 2 | 3;
}

const StatusBar = ({level}: StatusBarProps) => {
    return (
        <div
            className={classNames({
                'cmds-status-bar': true,
                [`cmds-status-bar--${level}`]: true,
            })}>
            <div className="cmds-status-bar__inner" />
        </div>
    );
};

export {StatusBar};

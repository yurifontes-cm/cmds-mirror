import React from 'react';
import classNames from 'classnames';
import './Spinner.scss';

export interface SpinnerProps {
    size?: 'small' | 'large' | 'full';
}

const Spinner = ({size = 'small'}: SpinnerProps) => {
    return (
        <div
            className={classNames(
                {
                    'cmds-spinner': true,
                    [`cmds-spinner--${size}`]: size,
                }
            )}
        >
            <div className="cmds-g-visuallyhidden">
                Loading, please wait
            </div>
            <div
                aria-hidden={true}
                className="cmds-spinner__indicator"
            />
        </div>
    );
}

export {Spinner};
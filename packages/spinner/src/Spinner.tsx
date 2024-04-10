import React from 'react';
import classNames from 'classnames';
import './Spinner.scss';

export interface SpinnerProps {
    /**
     * Specifies the size of the component. The full size should be contained in an element with its height set.
     */
    size?: 'small' | 'large' | 'full';
}
const Spinner = ({size = 'small'}: SpinnerProps) => {
    return (
        <div
            className={classNames(
                {
                    'cmds-spinner': true,
                    'qa-spinner': true,
                    [`cmds-spinner--${size}`]: size,
                }
            )}
        >
            <div
                aria-hidden={true}
                className="cmds-spinner__indicator"
            />
        </div>
    );
}

export {Spinner};
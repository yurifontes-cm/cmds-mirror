import React from 'react';
import classNames from 'classnames';
import './Spinner.scss';

export interface SpinnerProps {
    size?: 'small' | 'large' | 'full';
}
/**
 * ## Accessibility
 *
 * When the spinner is loaded, the screenreaders will announce, "Loading, please wait".
 *
 * However, when the spinner is removed after the loading has completed,
 * the screenreaders will not know of the change and will not announce any message.
 *
 * To indicate new content is available, when the spinner gets removed,
 * make a focus on an element which contains `aria-label` with the new information.
 */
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
            <div
                aria-live="polite"
                className="cmds-g-visuallyhidden"
                role="status"
            >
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

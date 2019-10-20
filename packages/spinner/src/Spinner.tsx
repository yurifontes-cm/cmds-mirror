import React, {PureComponent} from 'react';
import classNames from 'classnames';
import './Spinner.scss';

interface Props {
    /**
     * Specifies the alignment of the spinner. Currently only `center` is available.
     */
    align?: string;
    /**
     * Allows you to extend the classes of the spinner.
     */
    className?: string;
    /**
     * The size of the spinner.
     */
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
class Spinner extends PureComponent<Props> {
    static defaultProps = {
        size: 'small',
    };

    render() {
        const {className, size, align} = this.props;

        return (
            <div
                className={classNames(
                    {
                        'cmds-spinner': true,
                        [`cmds-spinner--${size}`]: size,
                        [`cmds-spinner--${align}`]: align,
                    },
                    className
                )}
            >
                <div aria-live="polite"
                    className="cmds-g-visuallyhidden"
                    role="status"
                >
                    Loading, please wait
                </div>
                <div aria-hidden={true}
                    className="cmds-spinner__indicator"
                />
            </div>
        );
    }
}

export {Spinner};

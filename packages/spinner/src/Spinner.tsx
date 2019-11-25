import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spinner.scss';

interface Props {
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
    static propTypes = {
        /**
         * The size of the spinner.
         */
        size: PropTypes.oneOf(['small', 'large', 'full']),
    };

    static defaultProps = {
        size: 'small',
    };

    render() {
        const {size} = this.props;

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
}

export {Spinner};

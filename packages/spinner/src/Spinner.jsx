import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spinner.scss';

/**
 * A component used to indicate that loading of the page or page elements is in progress.
 */
class Spinner extends PureComponent {
    static propTypes = {
        /**
         * Specifies the alignment of the spinner. Currently only `center` is available.
         */
        align: PropTypes.string,
        /**
         * Allows you to extend the classes of the spinner.
         */
        className: PropTypes.string,
        /**
         * The size of the spinner.
         */
        size: PropTypes.oneOf(['small', 'large']),
    };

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

import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Toast.scss';

/**
 * Write your component purpose here.
 */
class Toast extends PureComponent {
    static propTypes = {
        /**
         * Specifies the appearance of the component.
         */
        appearance: PropTypes.oneOf([
            'notification',
            'suggestion',
        ]),
        /**
         * Requires to set this function in the parent component.
         */
        toggleActive: PropTypes.func.isRequired,
    };

    static defaultProps = {
        appearance: 'notification',
        toggleActive: () => {},
    }

    escModal = e => {
        const {toggleActive} = this.props;

        e.stopPropagation();

        if (e.key === 'Esc' || e.key === 'Escape') {
            toggleActive();
        }
    };

    render() {
        const {
            appearance,
            children,
            className,
            toggleActive,
        } = this.props;

        return (
            <div
                aria-live="assertive"
                className={classNames(
                    {
                        'cmds-toast': true,
                        [`cmds-toast--${appearance}`]: true,
                    },
                    className
                )}
                role="alert"
            >
                <div className="cmds-toast__inner cmds-spacing--inner-x-large">
                    <button className="cmds-toast__button"
                        onClick={toggleActive}
                    >
                        <svg focusable="false"
                            height="8"
                            role="presentation"
                            viewBox="8 8 8 8"
                            width="8"
                        >
                            <path
                                d="M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z"
                                fill="currentColor"
                            />
                        </svg>
                    </button>
                    {children}
                </div>
            </div>
        );
    }
}

export {Toast};

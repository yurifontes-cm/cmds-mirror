import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Toast.scss';

// eslint-disable-next-line max-len
const closeSVGPath = 'M12 10.586L6.707 5.293a1 1 0 0 0-1.414 1.414L10.586 12l-5.293 5.293a1 1 0 0 0 1.414 1.414L12 13.414l5.293 5.293a1 1 0 0 0 1.414-1.414L13.414 12l5.293-5.293a1 1 0 1 0-1.414-1.414L12 10.586z';

/**
 * The Toast component is a notification-style component that can be dismissed by the user. Unlike the [Banner](/banner) component, the
 * Toast component is usually in a corner of the user interface, and sits on top of elements rather than inline.
 *
 * ## Accessibility
 *
 * The CMDS banner boxes will add the alert role which will send out an accessible alert event
 * to assistive technology products which can then notify the user about it.
 *
 * Using the alert role on an element implies that element has `aria-live="assertive"`.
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
         * This function should be specified in the parent component.
         */
        toggleActive: PropTypes.func.isRequired,
    };

    static defaultProps = {
        appearance: 'notification',
        toggleActive: () => {},
    }

    render() {
        const {
            appearance,
            children,
            className,
            toggleActive,
        } = this.props;

        const classList = classNames(
            {
                'cmds-toast': true,
                [`cmds-toast--${appearance}`]: true,
            },
            className
        );

        return (
            <div
                className={classList}
                role="alert"
            >
                <div className="cmds-toast__inner cmds-spacing--inner-x-large">
                    <button className="cmds-toast__close"
                        onClick={toggleActive}
                    >
                        <svg focusable="false"
                            height="8"
                            role="presentation"
                            viewBox="8 8 8 8"
                            width="8"
                        >
                            <path
                                d={closeSVGPath}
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

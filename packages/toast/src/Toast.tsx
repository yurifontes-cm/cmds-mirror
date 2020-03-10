import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import './Toast.scss';

interface Props {
    appearance: 'caution' | 'success' | 'error';
    onClose?: () => void;
    children: React.ReactNode | React.ReactNode[];
    id: string;
    qaOverride?: string;
}

/**
 * ## Accessibility
 *
 * This component uses `role="alert"` which will send out an accessible alert event to assistive technologies, which notifies the user.
 *
 * Using the alert role on an element implies that element has `aria-live="assertive"`.
 */
class Toast extends PureComponent<Props> {
    static propTypes = {
        /**
         * Specifies the appearance of the component.
         */
        appearance: PropTypes.oneOf(['caution', 'success', 'error']),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * A hook to fire when the close button is clicked. To be set in the parent component.
         */
        onClose: PropTypes.func,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
         */
        qaOverride: PropTypes.string,
    };

    static defaultProps = {
        appearance: 'caution',
    };

    render() {
        const {appearance, children, id, onClose, qaOverride} = this.props;

        const toastClassList = classNames(
            {
                'cmds-toast': true,
                [`cmds-toast--${appearance}`]: true,
                [`qa-toast-${id}`]: id && !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            }
        );

        const toastCloseClassList = classNames(
            {
                'cmds-toast__close': true,
                [`qa-toast-close-${id}`]: true,
            }
        );

        return (
            <div className={toastClassList} role="alert">
                <div className="cmds-toast__inner">
                    {onClose && (
                        <button className={toastCloseClassList} onClick={onClose}>
                            <CloseIcon size="16" />
                        </button>
                    )}
                    {children}
                </div>
            </div>
        );
    }
}

export {Toast};

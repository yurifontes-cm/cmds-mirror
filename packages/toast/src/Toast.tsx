import React, {PureComponent} from 'react';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {CloseButton} from '@cmds/close-button';
import './Toast.scss';

interface Props {
    appearance: 'caution' | 'success' | 'error';
    children: React.ReactNode | React.ReactNode[];
    heading?: string;
    id: string;
    qaOverride?: string;
    onClose?: () => void;
    version?: 'legacy' | 'current' | 'next';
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
         * Contents of the Toast.
         */
        children: PropTypes.node.isRequired,
        /**
         * An optional heading for the component.
         */
        heading: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * A hook to fire when the close button is clicked. To be set in the parent component.
         */
        onClose: PropTypes.func,
        /**
         * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
         */
        qaOverride: PropTypes.string,
        /**
         * Provides a way to manage visual breaking changes.
         */
        version: PropTypes.oneOf(['legacy', 'current', 'next']),
    };

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

    static defaultProps = {
        appearance: 'caution',
        version: 'current',
        theme: 'light',
    };

    render() {
        const {appearance, children, heading, id, onClose, qaOverride, version} = this.props;

        const {theme} = this.context;

        const toastClassList = classNames({
            'cmds-toast': true,
            [`cmds-toast--theme-${theme}`]: theme,
            [`cmds-toast--version-${version}`]: true,
            [`cmds-toast--${appearance}`]: true,
            [`qa-toast-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const toastCloseClassList = classNames({
            'cmds-toast__close': true,
            [`qa-toast-close-${id}`]: true,
        });

        return (
            <div className={toastClassList} role="alert">
                <div className="cmds-toast__inner">
                    {onClose && <CloseButton spacing="even" className={toastCloseClassList} onClick={onClose} />}
                    {heading && <h3 className="cmds-toast__heading">{heading}</h3>}
                    {children}
                </div>
            </div>
        );
    }
}

export {Toast};

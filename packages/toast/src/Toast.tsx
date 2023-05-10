import React from 'react';
import classNames from 'classnames';
import {CloseIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import './Toast.scss';

interface Props {
    /**
     * Specifies the appearance of the component.
     */
    appearance: 'caution' | 'success' | 'error';
    /**
     * Contents of the Toast.
     */
    children: React.ReactNode | React.ReactNode[];
     /**
     * An optional heading for the component.
     */
    heading?: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
     /**
     * A hook to fire when the close button is clicked. To be set in the parent component.
     */
    onClose?: () => void;
}

/**
 * ## Accessibility
 *
 * This component uses `role="alert"` which will send out an accessible alert event to assistive technologies, which notifies the user.
 *
 * Using the alert role on an element implies that element has `aria-live="assertive"`.
 */

const Toast = ({appearance = 'caution', children, heading, id, onClose, qaOverride}: Props) => {
    const toastClassList = classNames({
        'cmds-toast': true,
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
                {onClose && (
                    <div className={toastCloseClassList}>
                        <IconButton
                            id={`toast-close-${id}`}
                            appearance="simple"
                            onClick={onClose}
                            iconTitle="Close box"
                        >
                            <CloseIcon size="small" />
                        </IconButton>
                    </div>
                )}
                {heading && <h3 className="cmds-toast__heading">{heading}</h3>}
                {children}
            </div>
        </div>
    );
}

export {Toast};

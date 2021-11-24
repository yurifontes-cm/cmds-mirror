import React, {forwardRef} from 'react';
import classNames from 'classnames';
import './Snackbar.scss';

export interface SnackbarAction {
    /**
     * A function that calls when the action button is clicked.
     */
    onClick: () => void;
    /**
     * Text for the button.
     */
    buttonText: string;
}

interface SnackbarProps {
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Action button for the component.
     */
    action?: SnackbarAction;
    /**
     * Text content of the component.
     */
    children: React.ReactNode;
    /**
     * Allows you to add an icon to the left of the text in the button.
     */
    iconSlot?: React.ReactNode;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const Snackbar = forwardRef<HTMLDivElement, SnackbarProps>(({
    id,
    action,
    children,
    iconSlot,
    qaOverride,
}: SnackbarProps, ref) => {
    return (
        <div
            id={id}
            className={classNames({
                'cmds-snackbar': true,
                [`qa-snackbar-${id}`]: !qaOverride,
                [`qa-${qaOverride}`]: qaOverride,
            })}
            ref={ref}
            role="alert"
        >
            {iconSlot && (
                <div className="cmds-snackbar__icon">{iconSlot}</div>
            )}
            <div className="cmds-snackbar__text">{children}</div>
            {action && (
                <button type="button" className="cmds-snackbar__button" onClick={action.onClick}>
                    {action.buttonText}
                </button>
            )}
        </div>
    );
});


export {Snackbar};

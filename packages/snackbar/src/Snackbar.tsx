import React, {useState, useEffect, useRef, forwardRef} from 'react';
import classNames from 'classnames';
import './Snackbar.scss';

interface SnackbarProps {
    id: string;
    action?: {onClick: () => void; buttonText: string};
    children: React.ReactNode;
    iconSlot?: React.ReactNode;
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

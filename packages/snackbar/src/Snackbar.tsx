import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './Snackbar.scss';

interface SnackbarProps {
    id: string;
    action?: {onClick: () => void; buttonText: string};
    children: React.ReactNode;
    iconSlot: JSX.Element;
    isAutoDisappear: boolean;
    slideOutDelayInSeconds?: number;
    onClose?: () => void;
    isDismissibleOutside?: boolean;
}

const Snackbar = ({id, action, children, iconSlot, isAutoDisappear, slideOutDelayInSeconds, onClose, isDismissibleOutside = true}: SnackbarProps) => {
    const [shouldCloseSnackbar, setShouldCloseSnackbar] = useState(false);

    const snackbarStyle = slideOutDelayInSeconds ? {animationDelay: `0s, ${slideOutDelayInSeconds}s`} : {};
    return (
        <React.Fragment>
            {isDismissibleOutside ? (
                <ReactClickOutside
                    id={`click-outside-dialog-trigger-${id}`}
                    callback={() => {
                        setShouldCloseSnackbar(true);
                        if (onClose) {
                            onClose();
                        }
                    }}>
                    <div
                        id={id}
                        style={snackbarStyle}
                        className={classNames({
                            'cmds-snackbar': true,
                            'is-closing': shouldCloseSnackbar,
                            'is-auto-disappear': isAutoDisappear,
                        })}>
                        {iconSlot}
                        <div className="cmds-snackbar__text">{children}</div>
                        {action && (
                            <button type="button" className="cmds-snackbar__button" onClick={action.onClick}>
                                {action.buttonText}
                            </button>
                        )}
                    </div>
                </ReactClickOutside>
            ) : (
                <div
                    id={id}
                    style={snackbarStyle}
                    className={classNames({
                        'cmds-snackbar': true,
                        'is-closing': false,
                        'is-auto-disappear': false,
                    })}>
                    {iconSlot}
                    <div className="cmds-snackbar__text">{children}</div>
                    {action && (
                        <button type="button" className="cmds-snackbar__button" onClick={action.onClick}>
                            {action.buttonText}
                        </button>
                    )}
                </div>
            )}
        </React.Fragment>
    );
}


export { Snackbar };

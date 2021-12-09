import React from 'react';
import './SnackbarWrapper.scss';

interface SnackbarWrapperProps {
    /**
     * Contents of the SnackbarWrapper. Should be one single `Snackbar` component.
     */
    children: React.ReactNode;
}

const SnackbarWrapper = ({children}: SnackbarWrapperProps) => {
    return (
        <div className="cmds-snackbar-wrapper">
            {children}
        </div>
    );
};


export {SnackbarWrapper};

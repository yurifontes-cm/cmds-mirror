import React from 'react';
import './SnackbarWrapper.scss';

interface SnackbarProps {
    children: React.ReactNode;
}

const SnackbarWrapper = ({children}: SnackbarProps) => {
    return (
        <div className="cmds-snackbar-wrapper">
            {children}
        </div>
    );
};


export {SnackbarWrapper};

import React from 'react';
import './ColorPopup.scss';

interface ColorPopupProps {
    children: React.ReactNode;
}
const ColorPopup = ({children}: ColorPopupProps) => {
    return (
        <div className="cmds-colorpicker__popup">
            {children}
        </div>
    )
}

export {ColorPopup}
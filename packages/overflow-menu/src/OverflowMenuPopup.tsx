import React, {forwardRef} from 'react';
import './OverflowMenuPopup.scss';

interface OverflowMenuPopupProps {
    children: React.ReactNode;
}

const OverflowMenuPopup = forwardRef<HTMLDivElement, OverflowMenuPopupProps>(({children}: OverflowMenuPopupProps, ref) => {
    return (
        <div
            ref={ref}
            className="cmds-overflow-menu-popup">
                <div className="cmds-overflow-menu-popup__box">
                {children}
            </div>
        </div>
    )
});

export {OverflowMenuPopup};
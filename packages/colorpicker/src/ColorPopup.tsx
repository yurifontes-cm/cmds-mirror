import React, {useEffect, forwardRef, useRef} from 'react';
import {getFocusableElements} from './colorHelpers';
import './ColorPopup.scss';

interface ColorPopupProps {
    children: React.ReactNode;
    onClose: (triggerKey: string) => void;
}
const ColorPopup = forwardRef<HTMLDivElement, ColorPopupProps>(
    ({children, onClose = () => {}}: ColorPopupProps, ref) => {
        const popupKeyRef = useRef<HTMLDivElement>(null);

        const keydownListener = (event: KeyboardEvent) => {
            const {key} = event;

            const popup = popupKeyRef.current;

            if (!popup) {
                return;
            }

            if (key === 'Escape') {
                onClose('Escape');
                return;
            }

            const focusableElements = getFocusableElements(popup);

            const {activeElement} = document;

            const isLastElement = activeElement && activeElement.isSameNode(focusableElements.slice(-1)[0]);

            // Ensure shift tab doesn't close it

            if (isLastElement && key === 'Tab' && !event.shiftKey) {
                onClose('Tab');
                return;
            }
        };

        useEffect(() => {
            window.addEventListener('keydown', keydownListener);
            return () => {
                window.removeEventListener('keydown', keydownListener);
            };
        }, [keydownListener]);

        return (
            <div className="cmds-colorpicker-popup" ref={popupKeyRef}>
                <div className="cmds-colorpicker-popup__inner" ref={ref}>
                    {children}
                </div>
            </div>
        );
    }
);

export {ColorPopup};

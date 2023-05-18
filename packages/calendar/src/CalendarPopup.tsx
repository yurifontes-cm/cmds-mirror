import React, {useEffect, useRef} from 'react';
import './CalendarPopup.scss';

/**
 * Takes a domNode and returns an array of focusable elements. Excludes disabled, and anything with a negative tabIndex
 * @param domNode HTML Element
 */
export const getFocusableElements = (domNode: HTMLElement) => {
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([tabindex="-1"]'));
};

interface CalendarPopupProps {
    children: React.ReactNode;
    onClose: (triggerKey: string) => void;
}

const CalendarPopup = ({children, onClose = () => {}}: CalendarPopupProps) => {

    const popupRef = useRef<HTMLDivElement>(null);

    const keydownListener = (event: KeyboardEvent) => {

        const {key} = event;

        const popup = popupRef.current;

        if (!popup) {
            return;
        }

        if (key === 'Escape') {
            onClose('Escape');
            return;
        }

        const focusableElements = getFocusableElements(popupRef.current);

        const {activeElement} = document;

        const isLastElement = activeElement && activeElement.isSameNode(focusableElements.slice(-1)[0]);

        // Ensure shift tab doesn't close it
        if (isLastElement && key === 'Tab' && !event.shiftKey) {
            onClose('Tab');
            return;
        }

    }

    useEffect(() => {
        window.addEventListener('keydown', keydownListener);
        return () => {
            window.removeEventListener('keydown', keydownListener);
        };
    }, [keydownListener]);

    return (
        <div className="cmds-calendarpicker-popup" ref={popupRef}>
            {children}
        </div>
    )
};

export {CalendarPopup};
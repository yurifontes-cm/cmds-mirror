import {getFocusableElements} from '@cm-utils/dom-focus';

export const focusTrap = (parentElement: HTMLElement | null, event: KeyboardEvent | React.KeyboardEvent) => {
    if (event.key === 'Tab' && event.shiftKey && parentElement) {
        const focusableElements = getFocusableElements(parentElement);
        const [firstFocusableElement] = focusableElements;
        const [lastFocusableElement] = focusableElements.slice(-1);

        console.log('Shift tab key');
        console.log('focusable elements: ', focusableElements);
        console.log('first:', firstFocusableElement);
        console.log('last: ', lastFocusableElement);

        if (focusableElements.length === 0) {
            event.preventDefault();
        }

        if (document.activeElement && document.activeElement.isSameNode(parentElement)) {
            event.preventDefault();
            (lastFocusableElement as HTMLElement).focus();
            return;
        }

        if (document.activeElement && document.activeElement.isSameNode(firstFocusableElement)) {
            event.preventDefault();
            parentElement.focus();
            return;
        }
    }

    if (event.key === 'Tab' && !event.shiftKey && parentElement) {

        console.log('Tab key only');
        const focusableElements = getFocusableElements(parentElement);

        const [lastFocusableElement] = focusableElements.slice(-1);

        if (focusableElements.length > 0 && document.activeElement && document.activeElement.isSameNode(lastFocusableElement)) {
            event.preventDefault();
            parentElement.focus();
        }

        if (focusableElements.length === 0) {
            event.preventDefault();
        }
    }

    return;
};

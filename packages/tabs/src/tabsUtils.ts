/**
 * Takes a domNode and returns an array of tab elements with role="tab".
 * @param domNode HTML Element
 */
export const getTabElements = (domNode: HTMLElement) => {
    return Array.from(domNode.querySelectorAll('button[role="tab"]'));
};

/**
 * Moves focus to the previous tab within a tablist.
 * @param domNode HTML Element of tablist
 */
export const focusPrevTab = (domNode: HTMLElement) => {
    const focusableElements = getTabElements(domNode);
    const {activeElement} = document;

    const currentIndex = focusableElements.findIndex((el) => el.isSameNode(activeElement));

    if (currentIndex === -1) {
        return;
    }

    if (currentIndex === 0) {
        const [nextFocusableElement] = focusableElements.slice(-1);

        (nextFocusableElement as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex - 1];

    (nextFocusableElement as HTMLElement).focus();
}

/**
 * Moves focus to the next tab within a tablist.
 * @param domNode HTML Element of tablist
 */
export const focusNextTab = (domNode: HTMLElement) => {
    const focusableElements = getTabElements(domNode);
    const {activeElement} = document;
    const [firstFocusableElement] = focusableElements;

    const currentIndex = focusableElements.findIndex((el) => el.isSameNode(activeElement));

    if (currentIndex === focusableElements.length - 1) {
        (firstFocusableElement as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex + 1];

    (nextFocusableElement as HTMLElement).focus();
}

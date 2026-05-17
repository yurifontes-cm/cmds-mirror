/**
 * Takes a domNode and returns an array of tab elements with role="tab".
 * @param domNode HTML Element
 * @param tabSelector for tab
 */
export const getTabElements = (domNode: HTMLElement, tabSelector: string) => {
    return Array.from(domNode.querySelectorAll(tabSelector));
};

/**
 * Moves focus to the previous tab within a tablist.
 * @param domNode HTML Element of tablist
 * @param tabSelector for tab
 */
export const focusPrevTab = (domNode: HTMLElement, tabSelector: string) => {
    const focusableElements = getTabElements(domNode, tabSelector);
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
};

/**
 * Moves focus to the next tab within a tablist.
 * @param domNode HTML Element of tablist
 * @param tabSelector for tab
 */
export const focusNextTab = (domNode: HTMLElement, tabSelector: string) => {
    const focusableElements = getTabElements(domNode, tabSelector);
    const {activeElement} = document;
    const [firstFocusableElement] = focusableElements;

    const currentIndex = focusableElements.findIndex((el) => el.isSameNode(activeElement));

    if (currentIndex === focusableElements.length - 1) {
        (firstFocusableElement as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex + 1];

    (nextFocusableElement as HTMLElement).focus();
};

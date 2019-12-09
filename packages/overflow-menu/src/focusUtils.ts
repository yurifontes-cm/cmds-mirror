/**
 * Takes a domNode and returns an array of focusable elements. Excludes disabled.
 * @param domNode HTML Element
 */
export const getFocusableElements = (domNode: HTMLElement) => {
    // eslint-disable-next-line compat/compat
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled])'));
};

/**
 * Keyboard behaviour for entering a menu
 * @param domNode
 */
export const focusFirstElement = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const [firstFocusableEl] = focusableElements;

    (firstFocusableEl as HTMLElement).focus();
};

/**
 * Focuses the last item within a dom node
 * @param domNode HTML Element
 */
export const focusLastElement = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const [lastFocusableEl] = focusableElements.slice(-1);

    (lastFocusableEl as HTMLElement).focus();
};

/**
 * Seeks an element within a menu by its first letter
 * @param domNode
 * @param key
 */
export const focusFirstLetterElement = (domNode: HTMLElement, key: string) => {
    const {activeElement} = document;

    const focusableElements = getFocusableElements(domNode);

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    const remainingFocusableElements = focusableElements.slice(currentIndex + 1);

    const focusableTexts = remainingFocusableElements.map((item) => item.textContent!.charAt(0).toLowerCase());

    const foundFocusableIndex = focusableTexts.findIndex((element) => key === element);

    const nextIndex = foundFocusableIndex + currentIndex + 1;

    const nextFocusElement = focusableElements[nextIndex];

    (nextFocusElement as HTMLElement).focus();
};

/**
 * Cycles keyboard down within a menu
 * @param domNode HTML Element of menu
 */
export const focusNextElementInList = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const {activeElement} = document;

    const [firstFocusableEl] = focusableElements;

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    if (currentIndex === focusableElements.length - 1) {
        (firstFocusableEl as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex + 1];

    (nextFocusableElement as HTMLElement).focus();
};

/**
 * Cycles keyboard up within a menu
 * @param domNode HTML Element of menu
 */
export const focusPreviousElementInList = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const {activeElement} = document;

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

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

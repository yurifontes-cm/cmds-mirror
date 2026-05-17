export const getFocusableElements = (domNode: HTMLElement) => {
    const focusableElements = Array.from(
        domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled])')
    );

    return focusableElements;
};

export const focusFirstElement = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const [firstFocusableEl] = focusableElements;

    (firstFocusableEl as HTMLElement).focus();
};

export const focusFirstLetterElement = (domNode: HTMLElement, key: string) => {
    const {activeElement} = document;

    const focusableElements = getFocusableElements(domNode);

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    const remainingFocusableElements = focusableElements.slice(currentIndex + 1);

    const focusableTexts = remainingFocusableElements.map((item) => item.textContent?.trim().charAt(0).toLowerCase());

    const foundFocusableIndex = focusableTexts.findIndex((element) => key === element);

    const nextIndex = foundFocusableIndex + currentIndex + 1;

    const nextFocusElement = focusableElements[nextIndex];

    (nextFocusElement as HTMLElement).focus();
};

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

/**
 * Takes a domNode and returns an array of focusable elements. Excludes disabled.
 * @param domNode HTML Element
 */
export const getFocusableElements = (domNode: HTMLElement) => {
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled]), [tabindex]:not([disabled]):not([tabindex="-1"]'));
};

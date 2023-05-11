const TOP_COLLISION_BUFFER = 24;

const BOTTOM_COLLISION_BUFFER = 48;

export const getViewportDetails = (popupElement: HTMLDivElement, datepickerElement: HTMLDivElement) => {
    const popupDimensions = popupElement.getBoundingClientRect();

    const datepickerDimensions = datepickerElement.getBoundingClientRect();

    const {
        top: datepickerTop,
        left: datepickerLeft,
        right: datepickerRight,
        height: datepickerHeight,
    } = datepickerDimensions;

    const {height: popupHeight, width: popupWidth} = popupDimensions;

    const viewportHeight = window.innerHeight;

    const viewportWidth = window.innerWidth;

    // the available space needed to render upward
    const pixelsRequiredToOpenTop = datepickerTop - popupHeight + TOP_COLLISION_BUFFER;

    // available space needed to render downward
    const pixelsRequiredToOpenBottom = datepickerTop + popupHeight + BOTTOM_COLLISION_BUFFER;

    // the available space needed to render in the left direction
    const pixelsRequiredToOpenLeft = datepickerRight - popupWidth;

    // the available space needed to render in the right direction
    const pixelsRequiredToOpenRight = datepickerLeft + popupWidth;

    const viewportDetails = {
        datepickerTop,
        datepickerLeft,
        datepickerHeight,
        popupWidth,
        popupHeight,
        pixelsRequiredToOpenTop,
        pixelsRequiredToOpenBottom,
        pixelsRequiredToOpenLeft,
        pixelsRequiredToOpenRight,
        viewportWidth,
        viewportHeight,
    };

    return viewportDetails;
};

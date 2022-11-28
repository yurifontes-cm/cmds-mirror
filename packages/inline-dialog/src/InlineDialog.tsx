import React, {useState, useRef, useEffect, useLayoutEffect, forwardRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {usePrevious} from '@cm-utils/use-previous';
import {focusTrap} from '@cm-utils/dom-focus';
import classNames from 'classnames';
import './InlineDialog.scss';
import {useBoundaryIntersect} from './useBoundaryIntersect';

const TRIGGER_DIALOG_SPACE = 4;

const VERTICAL_COLLISION_BUFFER = 24;

export interface ViewportData {
    triggerLeft: number;
    triggerRight: number;
    bottom: number;
    triggerHeight: number;
    top: number;
    right: number;
    left: number;
    height: number;
    width: number;
    requiredSpaceTop: number;
    requiredSpaceLeft: number;
    requiredSpaceRight: number;
    requiredSpaceBottom: number;
    viewportWidth: number;
    viewportHeight: number;
    isOutOfBoundsTop: boolean;
    isOutOfBoundsBottom: boolean;
}

interface InlineDialogProps {
    /**
     * Prop to turn off autofocus, rarely recommended, but useful if you need to delay your focus.
     */
    autofocus?: boolean;
    /**
     * Button to supply to the Inline dialog. If this is a component, requires `forwardRef`.
     */
    buttonSlot: React.ReactNode;
    /**
     * Contents of the Inline dialog.
     */
    contentSlot: React.ReactNode;
    /**
     * Callback for when the trigger button is clicked, for controlled.
     */
    onTriggerClick?: (openState?: boolean) => void;
    /**
     * Call back for when clicked outside, for controlled.
     */
    onClose?: (openState?: boolean) => void;
    /**
     * Keyboard controls for when the Inline dialog is focused.
     */
    onKeyDown?: (event?: React.KeyboardEvent) => void;
    /**
     * If this is set, the Inline dialog’s state is externally closed. For controlled.
     */
    isDialogControlledOpen?: boolean;
    /**
     * A unique identifier for the component. Adds a qa hook. Must be unique for click outside functionality to work.
     */
    id: string;
    /**
     * Not recommended to go against the default, this will turn off focus trap behaviour.
     */
    isFocusTrapEnabled?: boolean;
    /**
     * Sets the width of the contentSlot box.
     */
    width?: string;
}

const InlineDialog = forwardRef<HTMLDivElement, InlineDialogProps>(({
    isDialogControlledOpen,
    buttonSlot,
    contentSlot,
    onClose = () => {},
    onTriggerClick = () => {},
    onKeyDown = () => {},
    id,
    autofocus = true,
    isFocusTrapEnabled = true,
    width: boxWidth = 'auto',
}: InlineDialogProps, ref) => {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const prevDialogOpen = usePrevious(isDialogOpen);
    const inlineDialogRef = useRef<HTMLDivElement>(null!);
    const innerDialogRef = useRef<HTMLDivElement>(null!);


    const [boundaryRef, elementEntry] = useBoundaryIntersect();


    console.log(elementEntry);

    const getViewportDetails = (): ViewportData => {
        const dialogElement = innerDialogRef.current;
        const triggerButton = inlineDialogRef.current;

        // we will probably need this guard
        if (!dialogElement || !triggerButton) {
            return {} as any;
        }

        const boundingClientRect = dialogElement.getBoundingClientRect();

        const triggerDimensions = triggerButton.getBoundingClientRect();

        const {top: triggerTop, left: triggerLeft, right: triggerRight, height: triggerHeight} = triggerDimensions;

        const {height, bottom, right, left, width} = boundingClientRect;

        const viewportBottom = window.innerHeight;

        const viewportRight = window.innerWidth;

        // the available space needed to render upward
        const requiredSpaceTop = triggerTop - height + VERTICAL_COLLISION_BUFFER;

        // available space needed to render downward
        const requiredSpaceBottom = (triggerTop + height + VERTICAL_COLLISION_BUFFER);

        // the available space needed to render in the left direction
        const requiredSpaceLeft = triggerRight - width;

        // the available space needed to render in the right direction
        const requiredSpaceRight = triggerLeft + width;

        // if the right value is greater than the viewportRight - then it'll be out of bounds

        const isOutOfBoundsTop = requiredSpaceTop < 0;

        const isOutOfBoundsBottom = viewportBottom < requiredSpaceBottom;

        const isOutOfBoundsLeft = requiredSpaceLeft < 0;

        const isOutOfBoundsRight = (triggerLeft + width) > viewportRight;

        const viewportDetails = {
            height,
            width,
            top: triggerTop,
            triggerLeft,
            triggerRight,
            triggerHeight,
            bottom,
            right, // how far is the right most part of it from the left
            left, // how far is the left most part of it from the left
            // all available space calcuations are how many pixels would be required to render this in a given direction
            requiredSpaceTop,
            requiredSpaceBottom,
            requiredSpaceLeft,
            requiredSpaceRight,
            // all out of bounds calculations are based on if when opening this - i'll be outside the boundary
            isOutOfBoundsBottom,
            isOutOfBoundsTop,
            isOutOfBoundsLeft,
            isOutOfBoundsRight,
            viewportWidth: viewportRight,
            viewportHeight: viewportBottom,
        };

        return viewportDetails;
    };


    const getHorizontalPosition = () => {

        const viewportDetails = getViewportDetails();

        const {triggerLeft, width, viewportWidth, requiredSpaceLeft} = viewportDetails;

        const triggerPlusWidth = triggerLeft + width;

        if (triggerPlusWidth > viewportWidth && requiredSpaceLeft < 0) {
            // its out of bounds on both directions, go from the left of the viewport
            console.log('open both');
            return {
                left: `-${triggerLeft}px`,
                right: 'auto',
            }
        } else if (requiredSpaceLeft < 0 && !(triggerPlusWidth > viewportWidth)) {
            console.log('open to right');
            // its out of bounds on the left. go from the left of the trigger and open right
            return {
                left: '0px',
                right: 'auto',
            }
        } else if (triggerPlusWidth <= viewportWidth && requiredSpaceLeft < 0) {
            console.log('open to left');
            // its out of bounds right. go from the right of the trigger and open left
            return {
                right: '0px',
                left: 'auto',
            }
        }

    }


    const [offset, setOffset] = useState({});

    // const [size, setSize] = useState({});

    // useResizeObserver(innerDialogRef, (entry) => setSize(entry.contentRect));

    // useEffect(() => {

    //     const viewportDetails = getViewportDetails();

    //     const {isOutOfBoundsTop, isOutOfBoundsBottom, requiredSpaceLeft, requiredSpaceRight, triggerHeight} = viewportDetails;

    //         const defaultTopPosition = `${triggerHeight + TRIGGER_DIALOG_SPACE}px`;

    //         const horizontalPosition = getHorizontalPosition();

    //         if (isOutOfBoundsTop && isOutOfBoundsBottom || isOutOfBoundsTop && !isOutOfBoundsBottom) {

    //             const positionOpeningDown = {
    //                 top: defaultTopPosition,
    //                 bottom: 'auto',
    //                 ...horizontalPosition,
    //             }

    //             setOffset(positionOpeningDown);
    //         } else if (isOutOfBoundsBottom) {

    //             const positionOpeningUp = {
    //                 top: 'auto',
    //                 bottom: defaultTopPosition,
    //                 ...horizontalPosition,
    //             }

    //             setOffset(positionOpeningUp);
    //         }

    // }, [size])



    const setInitialOffset = () => {
        const triggerButton = inlineDialogRef.current;

        if (!triggerButton) {
            return;
        }

        const triggerDimensions = triggerButton.getBoundingClientRect();

        // get the trigger height position, then add 4 px
        const {height} = triggerDimensions;

        const defaultTopPosition = `${height + TRIGGER_DIALOG_SPACE}px`;

        const defaultPosition = {
            top: defaultTopPosition,
            bottom: 'auto',
            right: 'auto',
            left: '0px',
        };

        setOffset(defaultPosition);

    }

    useEffect(() => {
        setInitialOffset();
    }, [])


    const setFocusToDialog = () => {
        const dialogElement = boundaryRef.current;

        if (dialogElement && autofocus) {
            // this is to manage the jump when it focuses
            // yeah i hate this too
            window.setTimeout(() => {
                dialogElement.focus();
            }, 0);
        }
    };


    useEffect(() => {
        if (isDialogControlledOpen !== undefined) {
            setDialogOpen(isDialogControlledOpen);
        }
        // any time this changes, make sure our dialog open matches
    }, [isDialogControlledOpen]);

    // useLayoutEffect(() => {

    //     if (prevDialogOpen === false) {
    //         setFocusToDialog();

    //         const viewportDetails = getViewportDetails();

    //         console.log(viewportDetails);

    //         const {isOutOfBoundsTop, isOutOfBoundsBottom, requiredSpaceLeft, requiredSpaceRight, triggerHeight} = viewportDetails;

    //         const defaultTopPosition = `${triggerHeight + TRIGGER_DIALOG_SPACE}px`;

    //         const horizontalPosition = getHorizontalPosition();

    //         if (isOutOfBoundsTop && isOutOfBoundsBottom || isOutOfBoundsTop && !isOutOfBoundsBottom) {

    //             const positionOpeningDown = {
    //                 top: defaultTopPosition,
    //                 bottom: 'auto',
    //                 ...horizontalPosition,
    //             }

    //             setOffset(positionOpeningDown);
    //         } else if (isOutOfBoundsBottom) {

    //             const positionOpeningUp = {
    //                 top: 'auto',
    //                 bottom: defaultTopPosition,
    //                 ...horizontalPosition,
    //             }

    //             setOffset(positionOpeningUp);
    //         }
    //     }
    // }, [isDialogOpen]);

    const returnFocusToButton = () => {
        const buttonRef = boundaryRef.current;
        const dialogButton = buttonRef && buttonRef.querySelector('button');

        if (dialogButton) {
            dialogButton.focus();
        }
    };

    const handleOnClose = () => {
        setDialogOpen(false);
        onClose();
    };

    const isDialogControlled = isDialogControlledOpen !== undefined;

    const buttonSlotProps = buttonSlot && (buttonSlot as React.ReactElement).props;

    const inlineDialogBoxStyles = (value: string) => {
        if (value === 'auto') {
            return {
                minWidth: '255px',
                width: value,
            };
        }
        return {
            width: value,
        };
    };

    return (
        <div
            className={classNames({
            'cmds-inline-dialog': true,
        })} ref={inlineDialogRef}>
            {Boolean(buttonSlot) &&
            <React.Fragment>
                {React.cloneElement(buttonSlot as React.ReactElement, {
                    ...(buttonSlotProps || {}),
                    onClick: () => {
                        onTriggerClick(!isDialogOpen);
                        setDialogOpen(!isDialogOpen);
                    },
                    onKeyDown: (event: KeyboardEvent) => {
                        if (event.key === 'Escape') {
                            handleOnClose();
                        }
                    },
                    id: `cmds-inline-dialog-trigger-button-${id}`,
                    type: 'button',
                    className: classNames({
                        'cmds-inline-dialog__trigger': !buttonSlotProps.className,
                        [`${((buttonSlot as React.ReactElement<HTMLButtonElement>))!.props.className}`]: ((buttonSlot as React.ReactElement<HTMLButtonElement>)).props.className,
                        'is-active': isDialogOpen,
                    }),
                })}
            </React.Fragment>
            }
            {(isDialogControlled && isDialogControlledOpen) ||
            (isDialogOpen && isDialogControlledOpen === undefined) ? (
                <div ref={boundaryRef}>
                    <ReactClickOutside
                        excludeIds={[`cmds-inline-dialog-box-${id}`, `cmds-inline-dialog-trigger-button-${id}`]}
                        id={`cmds-inline-dialog-box-${id}`}
                        callback={() => {
                            handleOnClose();
                        }}>
                        <div
                            tabIndex={0}
                            onKeyDown={(event: React.KeyboardEvent) => {
                                if (event.key === 'Escape') {
                                    handleOnClose();
                                    returnFocusToButton();
                                }

                                if (isFocusTrapEnabled) {
                                    focusTrap(boundaryRef.current, event);
                                }

                                onKeyDown(event);
                            }}
                            style={offset}
                            ref={innerDialogRef}
                            className="cmds-inline-dialog__positioner">
                            <div className="cmds-inline-dialog__box" style={inlineDialogBoxStyles(boxWidth)}>
                                {contentSlot}
                            </div>
                        </div>
                    </ReactClickOutside>
                </div>
            ) : null}
        </div>
    );
});

export {InlineDialog};

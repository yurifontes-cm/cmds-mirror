import React, {useState, useRef, useEffect, useLayoutEffect, forwardRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {usePrevious} from '@cm-utils/use-previous';
import {focusTrap} from '@cm-utils/dom-focus';
import classNames from 'classnames';
import './InlineDialog.scss';

const TRIGGER_DIALOG_SPACE = 4;

const TOP_COLLISION_BUFFER = 24;

const BOTTOM_COLLISION_BUFFER = 48;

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
     * An optional prop to pass in to trigger re-render calcaulations of the viewport.
     */
    checkViewportOnPropChange?: any;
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
     * If this is set, the Inline dialog’s open/closed state is controlled externally.
     */
    isDialogControlledOpen?: boolean;
    /**
     * A unique identifier for the component. Adds a qa hook. Must be unique for click outside functionality to work.
     */
    id: string;
    /**
     * Ref to handle things like size of the Inline dialog for viewport detection.
     */
    ref?: string;
    /**
     * Not recommended to go against the default, this will turn off focus trap behaviour.
     */
    isFocusTrapEnabled?: boolean;
    /**
     * Sets the width of the contentSlot box.
     */
    width?: string;
}

const InlineDialog = forwardRef<HTMLDivElement, InlineDialogProps>(
    (
        {
            isDialogControlledOpen,
            buttonSlot,
            contentSlot,
            onClose = () => {},
            onTriggerClick = () => {},
            onKeyDown = () => {},
            checkViewportOnPropChange,
            id,
            autofocus = true,
            isFocusTrapEnabled = true,
            width: boxWidth = 'auto',
        }: InlineDialogProps,
        ref
    ) => {
        const [isDialogOpen, setDialogOpen] = useState(false);
        const prevDialogOpen = usePrevious(isDialogOpen);
        const buttonContainerRef = useRef<HTMLDivElement>(null!);
        const innerDialogBoxRef = useRef<HTMLDivElement>(null!);

        const getViewportDetails = () => {
            const dialogElement = innerDialogBoxRef.current;
            const triggerButton = buttonContainerRef.current;

            const dialogBoxDimensions = dialogElement.getBoundingClientRect();

            const triggerDimensions = triggerButton.getBoundingClientRect();

            const {top: triggerTop, left: triggerLeft, right: triggerRight, height: triggerHeight} = triggerDimensions;

            const {height: dialogBoxHeight, width: dialogBoxWidth} = dialogBoxDimensions;

            const viewportHeight = window.innerHeight;

            const viewportWidth = window.innerWidth;

            // the available space needed to render upward
            const pixelsRequiredToOpenTop = triggerTop - dialogBoxHeight + TOP_COLLISION_BUFFER;

            // available space needed to render downward
            const pixelsRequiredToOpenBottom = triggerTop + dialogBoxHeight + BOTTOM_COLLISION_BUFFER;

            // the available space needed to render in the left direction
            const pixelsRequiredToOpenLeft = triggerRight - dialogBoxWidth;

            // the available space needed to render in the right direction
            const pixelsRequiredToOpenRight = triggerLeft + dialogBoxWidth;

            const viewportDetails = {
                triggerTop,
                triggerLeft,
                triggerHeight,
                dialogBoxWidth,
                dialogBoxHeight,
                pixelsRequiredToOpenTop,
                pixelsRequiredToOpenBottom,
                pixelsRequiredToOpenLeft,
                pixelsRequiredToOpenRight,
                viewportWidth,
                viewportHeight,
            };

            return viewportDetails;
        };

        const getHorizontalPosition = (viewportDetails: {
            triggerLeft: number;
            viewportWidth: number;
            pixelsRequiredToOpenLeft: number;
            pixelsRequiredToOpenRight: number;
        }) => {
            const {triggerLeft, viewportWidth, pixelsRequiredToOpenLeft, pixelsRequiredToOpenRight} = viewportDetails;

            // we need to open from the right edge of the trigger
            if (pixelsRequiredToOpenRight >= viewportWidth && pixelsRequiredToOpenLeft >= 0) {
                return {
                    right: '0px',
                    left: 'auto',
                };
            }

            // there isn't enough room left or right, so we try and open the dialog box on the left edge of the screen
            if (pixelsRequiredToOpenRight >= viewportWidth && pixelsRequiredToOpenLeft < 0) {
                return {
                    left: `-${triggerLeft}px`,
                    right: 'auto',
                };
            }

            // we need to open from the left edge of the trigger
            return {
                left: '0px',
                right: 'auto',
            };
        };

        const [offset, setOffset] = useState({});

        const setInitialOffset = () => {
            const inlineDialog = buttonContainerRef.current;

            if (!inlineDialog) {
                return;
            }

            // without being open, the inline dialog matches the trigger
            const triggerDimensions = inlineDialog.getBoundingClientRect();

            const {height: triggerHeight} = triggerDimensions;

            const defaultTopPosition = `${triggerHeight + TRIGGER_DIALOG_SPACE}px`;

            const defaultPosition = {
                top: defaultTopPosition,
                bottom: 'auto',
                right: 'auto',
                left: '0px',
            };

            setOffset(defaultPosition);
        };

        useEffect(() => {
            setInitialOffset();
        }, []);

        const setFocusToDialog = () => {
            const dialogElement = innerDialogBoxRef.current;

            if (dialogElement && autofocus) {
                // this is to manage the jump when it focuses, yeah i hate this too
                window.setTimeout(() => {
                    dialogElement.focus();
                }, 0);
            }
        };

        const getViewportOffset = () => {
            const dialogElement = innerDialogBoxRef.current;
            const triggerButton = buttonContainerRef.current;

            if (!dialogElement || !triggerButton) {
                return {};
            }

            const viewportDetails = getViewportDetails();

            const {viewportHeight, pixelsRequiredToOpenBottom, pixelsRequiredToOpenTop, triggerHeight} =
                viewportDetails;

            const defaultTopPosition = `${triggerHeight + TRIGGER_DIALOG_SPACE}px`;

            const horizontalPosition = getHorizontalPosition(viewportDetails);

            // it should open bottom if it has space to open bottom
            const hasSpaceToOpenBottom = pixelsRequiredToOpenBottom <= viewportHeight;
            // and if there's no space either side
            const hasNoSpaceEitherTopOrBottom =
                pixelsRequiredToOpenBottom > viewportHeight && pixelsRequiredToOpenTop < 0;

            if (hasSpaceToOpenBottom || hasNoSpaceEitherTopOrBottom) {
                return {
                    top: defaultTopPosition,
                    bottom: 'auto',
                    ...horizontalPosition,
                };
            }

            if (!hasSpaceToOpenBottom) {
                return {
                    top: 'auto',
                    bottom: defaultTopPosition,
                    ...horizontalPosition,
                };
            }

            return {
                top: defaultTopPosition,
                bottom: 'auto',
                ...horizontalPosition,
            };
        };

        // if the user controls the dialog open and close
        useEffect(() => {
            if (isDialogControlledOpen !== undefined) {
                setDialogOpen(isDialogControlledOpen);
            }
            // any time this changes, make sure our dialog open matches
        }, [isDialogControlledOpen]);

        // if the dialog opens set focus, and calculate the offset of the dialog
        useLayoutEffect(() => {
            if (prevDialogOpen === false) {
                setFocusToDialog();

                const viewportOffset = getViewportOffset();

                setOffset(viewportOffset);
            }
        }, [isDialogOpen]);

        // subscribe to the propChange for recalculations
        useEffect(() => {
            const viewportOffset = getViewportOffset();

            setOffset(viewportOffset);
        }, [checkViewportOnPropChange]);

        // when the dialog closes via keyboard, the trigger should always get its focus returned
        const returnFocusToButton = () => {
            const dialogButton = buttonContainerRef.current && buttonContainerRef.current.querySelector('button');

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

        // allow for a custom width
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
            <div className="cmds-inline-dialog" ref={buttonContainerRef}>
                {Boolean(buttonSlot) && (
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
                                [`${(buttonSlot as React.ReactElement<HTMLButtonElement>)!.props.className}`]: (
                                    buttonSlot as React.ReactElement<HTMLButtonElement>
                                ).props.className,
                                'is-active': isDialogOpen,
                            }),
                        })}
                    </React.Fragment>
                )}
                {(isDialogControlled && isDialogControlledOpen) ||
                (isDialogOpen && isDialogControlledOpen === undefined) ? (
                    <div ref={ref}>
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
                                        focusTrap(innerDialogBoxRef.current, event);
                                    }

                                    onKeyDown(event);
                                }}
                                style={offset}
                                ref={innerDialogBoxRef}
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
    }
);

export {InlineDialog};

import React, {useState, useRef, useEffect, forwardRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {usePrevious} from '@cm-utils/use-previous';
import {focusTrap} from '@cm-utils/dom-focus';
import classNames from 'classnames';
import './InlineDialog.scss';

export interface ViewportData {
    triggerLeft?: number;
    triggerRight?: number;
    bottom?: number;
    top?: number;
    right?: number;
    left?: number;
    height?: number;
    width?: number;
    availableSpaceTop?: number;
    availableSpaceLeft?: number;
    availableSpaceRight?: number;
    availableSpaceBottom?: number;
    viewportWidth?: number;
    viewportHeight?: number;
    isOutOfBoundsLeft: boolean;
    isOutOfBoundsRight: boolean;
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
     * Ref to handle things like size of the Inline dialog for viewport detection.
     */
    ref?: string;
    /**
     * Offset to manually control where the Inline dialog sits.
     */
    offset?: {
        top?: string;
        left?: string;
        bottom?: string;
        right?: string;
    };
    /**
     * Additional dependency to run the viewport check on changes for dynamic data inside the dialog.
     */
    checkViewportOnPropChange?: any;
    /**
     * Callback to report available space and viewport data when the dialog opens.
     */
    onOpenViewportCheck?: (viewportSafety: ViewportData) => void;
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
    offset = {
        top: '47px',
    },
    onClose = () => {},
    onTriggerClick = () => {},
    onKeyDown = () => {},
    id,
    onOpenViewportCheck = () => {},
    autofocus = true,
    checkViewportOnPropChange,
    isFocusTrapEnabled = true,
    width: boxWidth = 'auto',
}: InlineDialogProps, ref) => {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const prevDialogOpen = usePrevious(isDialogOpen);
    const inlineDialogRef = useRef<HTMLDivElement>(null!);
    const innerDialogRef = useRef<HTMLDivElement>(null!);

    const setFocusToDialog = () => {
        const dialogElement = innerDialogRef.current;

        if (dialogElement && autofocus) {
            // this is to manage the jump when it focuses
            // yeah i hate this too
            window.setTimeout(() => {
                dialogElement.focus();
            }, 0);
        }
    };

    const getViewportDetails = () => {
        const dialogElement = innerDialogRef.current;
        const triggerButton = inlineDialogRef.current;

        if (!dialogElement || !triggerButton) {
            return {};
        }

        const boundingClientRect = dialogElement.getBoundingClientRect();

        const triggerDimensions = triggerButton.getBoundingClientRect();

        const {top: triggerTop, left: triggerLeft, right: triggerRight} = triggerDimensions;

        const {height, bottom, right, left, width} = boundingClientRect;

        const VERTICAL_COLLISION_BUFFER = 48;

        const viewportBottom = window.innerHeight;

        const viewportRight = window.innerWidth;

        // the available space needed to render top
        const availableSpaceTop = triggerTop - height + VERTICAL_COLLISION_BUFFER;

        // available space needed to render bottom
        const availableSpaceBottom = (triggerTop + height + VERTICAL_COLLISION_BUFFER);

        // the available space needed to render right
        const availableSpaceRight = (width + triggerLeft);

        // the available space needed to render left
        const availableSpaceLeft = (width - triggerLeft);

        // if the right value is greater than the viewportRight - then it'll be out of bounds

        const isOutOfBoundsTop = availableSpaceTop < 0;

        const isOutOfBoundsBottom = viewportBottom < availableSpaceBottom;

        const isOutOfBoundsLeft = left < 0;

        const isOutOfBoundsRight = right > viewportRight;

        const viewportDetails = {
            height,
            width,
            top: triggerTop,
            triggerLeft,
            triggerRight,
            bottom,
            right, // how far is the right most part of it from the left
            left, // how far is the left most part of it from the left
            // all available space calcuations are how many pixels would be required to render this in a given direction
            availableSpaceTop,
            availableSpaceBottom,
            availableSpaceLeft,
            availableSpaceRight,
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

    useEffect(() => {
        if (isDialogControlledOpen !== undefined) {
            setDialogOpen(isDialogControlledOpen);
        }
        // any time this changes, make sure our dialog open matches
    }, [isDialogControlledOpen]);

    useEffect(() => {
        if (prevDialogOpen === false) {
            setFocusToDialog();

            const viewportDetails = getViewportDetails();

            onOpenViewportCheck(viewportDetails as ViewportData);
        }
    }, [isDialogOpen]);

    useEffect(() => {
        if (checkViewportOnPropChange) {
            const viewportDetails = getViewportDetails();

            onOpenViewportCheck(viewportDetails as ViewportData);
        }
    }, [checkViewportOnPropChange]);

    const returnFocusToButton = () => {
        const buttonRef = inlineDialogRef.current;
        const dialogButton = buttonRef && buttonRef.querySelector('button');

        if (dialogButton) {
            dialogButton.focus();
        }
    };

    const handleOnClose = () => {
        setDialogOpen(false);
        onClose();
    };

    const {top, left, bottom, right} = offset;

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
                                    focusTrap(innerDialogRef.current, event);
                                }

                                onKeyDown(event);
                            }}
                            style={{
                                top,
                                bottom,
                                left,
                                right,
                            }}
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

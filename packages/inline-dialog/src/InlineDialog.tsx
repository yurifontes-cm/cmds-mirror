import React, {useState, useRef, useEffect, forwardRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {usePrevious} from '@cm-utils/use-previous';
import {focusTrap} from '@cm-utils/dom-focus';
import classNames from 'classnames';
import './InlineDialog.scss';

export interface ViewportData {
    bottom?: number;
    top?: number;
    right?: number;
    left?: number;
    height?: number;
    width?: number;
    availableSpaceTop?: number;
    availableSpaceBottom?: number;
    viewportWidth?: number;
    viewportHeight?: number;
}

interface InlineDialogProps {
    /**
     * Prop to turn off autofocus, rarely recommended, but useful if you need to delay your focus.
     */
    autofocus?: boolean;
    /**
     * Provided class name to the trigger button. For uncontrolled.
     */
    triggerClassName?: string;
    /**
     * Provided active class name. For uncontrolled.
     */
    triggerActiveClassName?: string;
    /**
     * Button to supply to the Inline dialog. If this is a component, requires `forwardRef`.
     */
    triggerButtonSlot: React.ReactNode;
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
     * Setting to receive clicks on the Inline dialog and set the Inline dialog to closed. For uncontrolled.
     */
    enableCloseOnDialogClick?: boolean;
    /**
     * A unique identifier for the component. Adds a qa hook. Must be unique for click outside functionality to work.
     */
    id: string;
    /**
     * Ref to handle things like focus for the button.
     */
    triggerRef?: string;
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
}
const InlineDialog = forwardRef(({
    triggerClassName = '',
    triggerActiveClassName = '',
    isDialogControlledOpen,
    triggerButtonSlot,
    contentSlot,
    triggerRef,
    offset = {},
    enableCloseOnDialogClick = false,
    onClose = () => {},
    onTriggerClick = () => {},
    onKeyDown = () => {},
    id,
    onOpenViewportCheck = () => {},
    autofocus = true,
    checkViewportOnPropChange,
    isFocusTrapEnabled = true,
}: InlineDialogProps, ref: any) => {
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

        if (!dialogElement) {
            return {};
        }

        const boundingClientRect = dialogElement.getBoundingClientRect();

        const {height, top, bottom, right, left, width} = boundingClientRect;

        const availableSpaceTop = top - height;

        const viewportBottom = window.innerHeight;

        const viewportRight = window.innerWidth;

        const availableSpaceBottom = viewportBottom - bottom;

        const viewportDetails = {
            height,
            width,
            top,
            bottom,
            right, // how far is the right most part of it from the left
            left, // how far is the left most part of it from the left
            availableSpaceTop,
            availableSpaceBottom,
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

            onOpenViewportCheck(viewportDetails);
        }
    }, [isDialogOpen]);

    useEffect(() => {
        if (checkViewportOnPropChange) {
            const viewportDetails = getViewportDetails();

            onOpenViewportCheck(viewportDetails);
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

    // only apply className if they opt in, otherwise they provide the classname
    // this is a controlled vs uncontrolled thing
    const appliedClassName = triggerClassName ? {
        className: classNames({
            [`${triggerClassName}`]: triggerClassName,
            [`${triggerActiveClassName}`]: triggerActiveClassName && isDialogOpen,
        }),
    }
    : {};

    return (
        <div className="cmds-inline-dialog" ref={inlineDialogRef}>
            <React.Fragment>
                {React.cloneElement(triggerButtonSlot as React.ReactElement, {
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
                    ref: triggerRef,
                    type: 'button',
                    ...appliedClassName,
                })}
            </React.Fragment>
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
                            onClick={() => {
                                if (enableCloseOnDialogClick) {
                                    handleOnClose();
                                    returnFocusToButton();
                                }
                            }}
                            style={{
                                top,
                                bottom,
                                left,
                                right,
                            }} ref={innerDialogRef}
                            className="cmds-inline-dialog__positioner">
                        <div className="cmds-inline-dialog__box">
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

import React, {useEffect, forwardRef, useRef} from 'react';
import classNames from 'classnames';
import {Button, IconButton} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import './FlatDialog.scss';

interface ActionObject {
    [key: string]: any;
}

interface FlatDialogProps {
    /**
     * Adds CMDS buttons at the bottom of the Dialog; has access to all CMDS button props.
     */
    actionSlot?: ActionObject[];
    /**
     * Specifies the appearance of the component.
     */
    appearance?: 'dialog' | 'takeover';
    /**
     * Supplies an accessible label for the Dialog, which is usually the title.
     */
    ariaLabel: string;
    /**
     * Allows the autofocus to be turned off. Default autofocus behaviour is that when the dialog is opened, we focus the first focusable element.
     */
    hasAutoFocus?: boolean;
    /**
     * Main content for the Dialog.
     */
    contentSlot: React.ReactNode | React.ReactNode[];
    /**
     * Custom footer slot for the Dialog. Will override `actionSlot`, so no styles (e.g. spacing) will be applied.
     */
    footerSlot?: React.ReactNode | React.ReactNode[];
    /**
     * Signals if the close button is present or not.
     */
    hasCloseButton?: boolean;
    /**
     * Signals if dividers are present between the dialog header and content, and the content and actions. If `footerSlot` is used, the divider will also appear above the footer, but the slot will remain flexible.
     */
    hasDividers?: boolean;
    /**
     * Heading slot for the Dialog. Should contain at least a heading element.
     */
    headingSlot?: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the scrolling of the Dialog content is on or off. Can be turned off when popup items such as the [Typeahead](/#/components/typeahead) increase the contents of the Dialog.
     */
    isContentScrollable?: boolean;
    /**
     * Allows the Dialog to be dismissed by clicking the area outside of it.
     */
    isDismissibleOutside?: boolean;
    /**
     * Allows the height of the Dialog to be as tall as the viewport height. The height will remain the same even if content does not
     * fill the space.
     */
    isFullScreenHeight?: boolean;
    /**
     * Allows focus locking to be disabled.
     */
    isFocusLockDisabled?: boolean;
    /**
     * Enables the `body` content of the page to be scrollable.
     */
    isHtmlBodyScrollable?: boolean;
    /**
     * Signals if the dialog is open.
     */
    isOpen?: boolean;
    /**
     * Enables the entire Dialog to be scrollable. May be desired if `isContentScrollable={false}` or if `hasDividers={false}`, or if
     * dialog has a large amount of content.
     */
    isScrollable?: boolean;
    /**
     * Allows the max-height of the Dialog to be overridden.
     */
    maxHeight?: string;
    /**
     * A hook to fire when the close button is clicked. To be set in the parent component.
     */
    onClose?: () => void;
    /**
     * A function that is triggered when the Dialog is open.
     */
    onOpen?: () => void;
    /**
     * Sets the desired width of the Dialog. If the viewport width is smaller than the specified width, it will scale down to fit.
     */
    width?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const FlatDialog = forwardRef<HTMLDialogElement, FlatDialogProps>(
    (
        {
            actionSlot,
            ariaLabel,
            hasAutoFocus = true,
            appearance = 'dialog',
            contentSlot,
            footerSlot,
            hasCloseButton = true,
            hasDividers,
            headingSlot,
            id,
            isContentScrollable = true,
            isDismissibleOutside,
            isHtmlBodyScrollable,
            isFullScreenHeight,
            isOpen,
            isScrollable,
            maxHeight,
            onClose = () => {},
            onOpen = () => {},
            width,
            isFocusLockDisabled,
            qaOverride,
            ...props
        }: FlatDialogProps,
    ) => {
        const dialogRef = useRef<HTMLDialogElement>(null);

        useEffect(() => {
            const isDialogOpen = isOpen && dialogRef.current !== null;
            const isDialogBackdropDismissible = isDismissibleOutside && isDialogOpen;

            if (isDialogOpen) {
                dialogRef.current.showModal();
            }

            if (!isOpen && dialogRef.current !== null) {
                dialogRef.current.close();
            }

            // if (isDialogBackdropDismissible) {
            //     const dialog = dialogRef.current;

            //     dialog.addEventListener('click', (event) => {
            //         const rect = dialog.getBoundingClientRect();
            //         const isInDialog = (
            //             (rect.top <= event.clientY) &&
            //             (event.clientY <= rect.top + rect.height) &&
            //             (rect.left <= event.clientX) &&
            //             (event.clientX <= rect.left + rect.width)
            //         );

            //         if (!isInDialog) {
            //             // this has an issue where it thinks a choice inside the dialog should close it... whaaaa
            //             onClose();
            //             dialog.close();
            //         }
            //     });
            // }
        }, [isOpen]);

        const dialogClassList = classNames({
            'cmds-flat-dialog': true,
            'cmds-flat-dialog--has-dividers': hasDividers,
            'cmds-flat-dialog--full-screen-height': isFullScreenHeight,
            'cmds-flat-dialog--is-overflow-disabled': !isContentScrollable,
            'cmds-flat-dialog--is-scrollable': isScrollable,
            [`cmds-flat-dialog--appearance-${appearance}`]: true,
            [`qa-dialog-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const dialogStyle = {
            width: width ? `min(100%, ${width})` : 'initial',
        };

        const showFooterSlot = footerSlot || (footerSlot && actionSlot !== undefined);

        const displayFooter = (displayDividers: boolean | undefined) => {
            if (displayDividers) {
                return <footer className="cmds-flat-dialog__footer cmds-flat-dialog__footer-slot">{footerSlot}</footer>;
            }
            return footerSlot;
        };

        const showActionSlot = actionSlot !== undefined && !footerSlot;

        const handleClickOutside = (event: React.MouseEvent<HTMLDialogElement>) => {

            const {target} = event;

            if (!(target as HTMLElement).closest('.js-flat-dialog-inner')) {
                onClose();
            }
        }

        const handleCancel = (event: React.KeyboardEvent) => {
            const {key} = event;

            if (key === 'Escape') {
                onClose();
            }
        }

        return (
            <dialog
                ref={dialogRef}
                onClick={isDismissibleOutside ? handleClickOutside : undefined}
                onKeyDown={handleCancel}
                className={dialogClassList}
                style={dialogStyle}
            >
                <div className="cmds-flat-dialog__inner js-flat-dialog-inner" style={{maxHeight}}>
                    {headingSlot && <header className="cmds-flat-dialog__header">{headingSlot}</header>}
                    <div className="cmds-flat-dialog__content">{contentSlot}</div>
                    {showFooterSlot && displayFooter(hasDividers)}
                    {showActionSlot && (
                        <footer className="cmds-flat-dialog__footer">
                            {actionSlot &&
                                actionSlot.map((action, index) => {
                                    const {
                                        appearance: buttonAppearance,
                                        text,
                                        onClick,
                                        ...actionProps
                                    } = action;

                                    return (
                                        <span className="cmds-flat-dialog__action" key={index}>
                                            <Button
                                                {...actionProps}
                                                appearance={buttonAppearance === 'link' ? 'link-secondary' : buttonAppearance}
                                                id={`dialog-button-${id}-${index}`}
                                                key={index}
                                                onClick={onClick}>
                                                {text}
                                            </Button>
                                        </span>
                                    );
                                })}
                        </footer>
                    )}
                    {hasCloseButton && (
                        <div className="cmds-flat-dialog-header__actions">
                            <IconButton
                                appearance="simple"
                                id={`dialog-${id}-close`}
                                iconTitle="Close dialog"
                                onClick={onClose}
                            >
                                <CloseIcon size="20" />
                            </IconButton>
                        </div>
                    )}
                </div>
            </dialog>
        );
    }
);

export {FlatDialog};

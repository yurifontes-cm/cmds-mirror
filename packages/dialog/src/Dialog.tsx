import React, {useLayoutEffect, forwardRef, useImperativeHandle, useRef} from 'react';
import classNames from 'classnames';
import FocusLock from 'react-focus-lock';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Button} from '@cmds/button';
import {TooltipPopover} from '@cmds/tooltip';
import {CloseIcon} from '@cmds/icon';
import './Dialog.scss';

interface ActionObject {
    [key: string]: any;
}

interface DialogProps {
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
    hasCloseButton: boolean;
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
     * Signals this is a content dialog and when hasDiviers are enabled, do not scroll the content, but the entire page.
     */
    isContentDialog?: boolean;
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
    onClose: () => void;
    /**
     * A function that is triggered when the Dialog is open.
     */
    onOpen: () => void;
    /**
     * Sets the desired width of the Dialog. If the viewport width is smaller than the specified width, it will scale down to fit.
     */
    width?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

type DialogHandleType = ((instance: DialogHandle | null) => void) | React.MutableRefObject<DialogHandle | null> | null;

export type DialogHandle = {
    dialogInnerRef: React.RefObject<HTMLDivElement>;
    dialogInnerWrapperRef: React.RefObject<HTMLDivElement>;
    dialogPositionRef: React.RefObject<HTMLDivElement>;
};

const Dialog = forwardRef<DialogHandle, DialogProps>(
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
            isContentDialog,
            isContentScrollable = true,
            isDismissibleOutside,
            isHtmlBodyScrollable,
            isFullScreenHeight,
            isScrollable = true,
            maxHeight,
            onClose = () => {},
            onOpen = () => {},
            width,
            isFocusLockDisabled,
            qaOverride,
            version = 'current',
            ...props
        }: DialogProps,
        ref: DialogHandleType
    ) => {
        const dialogInnerRef = useRef<HTMLDivElement>(null);
        const dialogInnerWrapperRef = useRef<HTMLDivElement>(null);
        const dialogPositionRef = useRef<HTMLDivElement>(null);

        useImperativeHandle(ref, () => ({
            dialogInnerRef,
            dialogInnerWrapperRef,
            dialogPositionRef,
        }));

        const escDialog = (event: KeyboardEvent) => {
            event.stopPropagation();

            if (event.key === 'Esc' || event.key === 'Escape') {
                const {activeElement} = document;

                // prevent escape firing it is focused on an overflow menu
                if (activeElement?.classList.contains('js-overflow-menu-trigger')) {
                    return;
                }

                // prevent escape firing if we're in an inline dialog
                if (activeElement?.id.includes('cmds-inline-dialog-trigger-button')) {
                    return;
                }
                onClose();
            }
        };

        useLayoutEffect(() => {
            const body = document.querySelector('body');

            if (body && !isHtmlBodyScrollable) {
                body.style.overflow = 'hidden';
            }

            function handleKeydown() {
                document.addEventListener('keydown', escDialog, false);
            }

            handleKeydown();

            return () => {
                // handle the null without `!`
                // const body = document.querySelector('body');

                if (body && !isHtmlBodyScrollable) {
                    body.style.overflow = 'visible';
                }

                document.removeEventListener('keydown', escDialog, false);
            };
        }, []);

        const dialogClassList = classNames({
            'cmds-dialog': true,
            [`cmds-dialog--version-${version}`]: true,
            'cmds-dialog--has-dividers': hasDividers,
            'cmds-dialog--is-content-dialog': isContentDialog,
            'cmds-dialog--full-screen-height': isFullScreenHeight,
            'cmds-dialog--is-overflow-disabled': !isContentScrollable,
            'cmds-dialog--is-scrollable': isScrollable,
            [`cmds-dialog--appearance-${appearance}`]: true,
            [`qa-dialog-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const dialogStyle = {
            width: width ? `min(100%, ${width})` : 'initial',
        };

        const showFooterSlot = footerSlot || (footerSlot && actionSlot !== undefined);

        const displayFooter = (displayDividers: boolean | undefined) => {
            if (displayDividers) {
                return <footer className="cmds-dialog__footer cmds-dialog__footer--footerslot">{footerSlot}</footer>;
            }
            return footerSlot;
        };

        const showActionSlot = actionSlot !== undefined && !footerSlot;

        return (
            <FocusLock disabled={isFocusLockDisabled} autoFocus={hasAutoFocus}>
                <div className={dialogClassList}>
                    <div ref={dialogPositionRef} className="cmds-dialog__position">
                        <div
                            {...props}
                            aria-label={ariaLabel}
                            aria-modal="true"
                            id={`dialog-wrapper-${id}`}
                            className="cmds-dialog__inner-wrapper"
                            role="dialog"
                            ref={dialogInnerWrapperRef}
                            style={dialogStyle}>
                            <ReactClickOutside
                                id={`dialog-${id}`}
                                excludeSelectors={[`#dialog-wrapper-${id}`]}
                                callback={isDismissibleOutside ? onClose : () => {}}>
                                <div ref={dialogInnerRef} className="cmds-dialog__inner" style={{maxHeight}}>
                                    {headingSlot && <header className="cmds-dialog__header">{headingSlot}</header>}
                                    <div className="cmds-dialog__content">{contentSlot}</div>
                                    {showFooterSlot && displayFooter(hasDividers)}
                                    {showActionSlot && (
                                        <footer className="cmds-dialog__footer">
                                            {actionSlot &&
                                                actionSlot.map((action, index) => {
                                                    const {
                                                        appearance: buttonAppearance,
                                                        text,
                                                        onClick,
                                                        ...actionProps
                                                    } = action;

                                                    return (
                                                        <span className="cmds-dialog__action" key={index}>
                                                            <Button
                                                                {...actionProps}
                                                                appearance={buttonAppearance}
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
                                        <div className="cmds-dialog-header__actions">
                                            <button
                                                className={classNames({
                                                    'cmds-dialog__close-button': true,
                                                    [`qa-dialog-${id}-close-button`]: true,
                                                })}
                                                type="button"
                                                onClick={onClose}>
                                                <CloseIcon size="base" />
                                            </button>
                                            <div className="cmds-dialog__close-popover">
                                                <TooltipPopover
                                                    id={`dialog-close-${id}`}
                                                    arrowPosition="top-right"
                                                    type="infotip"
                                                    width="auto">
                                                    Close
                                                </TooltipPopover>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </ReactClickOutside>
                        </div>
                    </div>
                </div>
            </FocusLock>
        );
    }
);

export {Dialog};

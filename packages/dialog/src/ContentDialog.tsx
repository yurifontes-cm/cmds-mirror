import React, {useRef, useLayoutEffect} from 'react';
import classNames from 'classnames';
import {Spacing} from '@cmds/spacing';
import {Dialog, DialogHandle} from './Dialog';
import './ContentDialog.scss';

interface ContentDialogProps {
    /**
     * Main content for the ContentDialog.
     */
    contentSlot: React.ReactNode;
    /**
     * Custom footer slot for the ContentDialog. Displays in the bottom right of the ContentDialog.
     */
    footerSlot?: React.ReactNode;
    /**
     * Signals if the close button is present or not.
     */
    hasCloseButton?: boolean;
    /**
     * Signals if dividers are present between the ContentDialog header and content, and the content and actions.
     */
    hasDividers?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Allows the ContentDialog to be dismissed by clicking the area outside of it.
     */
    isDismissibleOutside?: boolean;
    /**
     * Allows focus locking to be disabled.
     */
    isFocusLockDisabled?: boolean;
    /**
     * Signals if the footer is hidden.
     */
    isFooterHidden?: boolean;
    /**
     * Signals if the footer remains fixed at the bottom of the ContentDialog while scrolling.
     */
    isFooterSticky: boolean;
    /**
     * Primary action at the bottom of the ContentDialog.
     */
    primaryButton?: React.ReactNode;
    /**
     * Secondary action at the bottom of the ContentDialog.
     */
    secondaryButton?: React.ReactNode;
    /**
     * Size of the component.
     */
    size?: 'small' | 'medium' | 'full';
    /**
     * Title that displays at the top of the ContentDialog.
     */
    title: string;
    /**
     * A hook to fire when the close button is clicked. To be set in the parent component.
     */
    onClose: () => void;
    /**
     * A function that is triggered when the ContentDialog is open.
     */
    onOpen?: () => void;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const ContentDialog = ({
    contentSlot,
    footerSlot,
    hasCloseButton = true,
    hasDividers,
    isDismissibleOutside,
    isFocusLockDisabled,
    isFooterSticky,
    isFooterHidden,
    id = 'content',
    size = 'medium',
    primaryButton,
    secondaryButton,
    title,
    onClose,
    onOpen = () => {},
}: ContentDialogProps) => {
    const dialogRef = useRef<DialogHandle>(null);

    const throttle = (callback: () => void, limit: number): (() => void) => {
        let wait = false;

        return () => {
            if (!wait) {
                // eslint-disable-next-line callback-return
                callback();
                wait = true;
                setTimeout(() => {
                    wait = false;
                }, limit);
            }
        };
    };

    const isDialogRefPopulated = (): boolean => {
        return Boolean(dialogRef?.current?.dialogInnerRef?.current);
    };

    function handleStickyFooter() {
        if (!isFooterSticky || !isDialogRefPopulated()) {
            return;
        }

        const inner = dialogRef.current!.dialogInnerRef.current;
        const innerWrapper = dialogRef.current!.dialogInnerWrapperRef.current;
        const bottomPos = innerWrapper!.getBoundingClientRect().bottom;
        const viewportHeight = window.innerHeight;

        if (bottomPos >= viewportHeight) {
            // fix the position
            inner!.classList.add('is-footer-sticky');
        } else {
            inner!.classList.remove('is-footer-sticky');
        }
    }

    // When sticky footer is enabled, we need to check below for the first rendering
    // as windows takes up the scrollbar width which conflicting with fix position
    useLayoutEffect(() => {
        function checkVisibleScrollbar() {
            const inner = dialogRef.current!.dialogInnerRef.current;
            // get the window width
            const winWidth = window.innerWidth;
            // get the width of .cmds-dialog__position which might be different if having scrollbar on Windows OS from Mac
            const dialogWidth = dialogRef.current!.dialogPositionRef.current!.clientWidth;

            if (winWidth !== dialogWidth) {
                // Likely Windows
                inner!.classList.add('is-scrollbar-visible');
            }
        }

        checkVisibleScrollbar();
    }, []);

    useLayoutEffect(() => {
        const dialogWrapper = dialogRef.current!.dialogPositionRef.current;

        function watchScroll() {
            dialogWrapper!.addEventListener('scroll', handleStickyFooter);
        }

        watchScroll();

        return () => dialogWrapper!.removeEventListener('scroll', handleStickyFooter);
    }, []);

    useLayoutEffect(() => {
        // need here to update the position of the sticky footer
        handleStickyFooter();
    });

    // Detect if dialog is taller than viewport height
    // if smaller than vh, position to center
    function handleVerticalCenter() {
        if (!isDialogRefPopulated()) {
            return;
        }

        const viewportHeight = window.innerHeight;
        const dialogPos = dialogRef.current!.dialogPositionRef.current;
        const dialogPaddingRaw = window.getComputedStyle(dialogPos!).paddingLeft;
        const dialogPaddings = parseInt(dialogPaddingRaw.replace(/\D/g, ''), 10) * 2;
        const innerWrapper = dialogRef.current!.dialogInnerWrapperRef.current;
        const dialogInnerHeight = innerWrapper!.getBoundingClientRect().height;

        if (dialogInnerHeight + dialogPaddings < viewportHeight) {
            // center in Dialog.scss
            dialogPos!.classList.add('cmds-dialog__position--center');
        } else {
            // flex-start
            dialogPos!.classList.remove('cmds-dialog__position--center');
        }
    }

    useLayoutEffect(() => {
        handleVerticalCenter();
    });

    useLayoutEffect(() => {
        window.addEventListener('resize', throttle(handleVerticalCenter, 100));
        window.addEventListener('resize', throttle(handleStickyFooter, 100));

        return () => {
            window.removeEventListener('resize', handleVerticalCenter);
            window.removeEventListener('resize', handleStickyFooter);
        };
    }, []);

    const footerClassNames = classNames({
        'cmds-dialog__footer-inner': true,
        [`cmds-dialog__footer-inner--${size}`]: true,
    });

    const sizes = {
        small: '652px',
        medium: '962px',
        full: '100%',
    };

    const showFooter = (primaryButton || secondaryButton || footerSlot) && !isFooterHidden;

    return (
        <div className="cmds-content-dialog">
            <Dialog
                ariaLabel={title}
                headingSlot={<h1 className="cmds-typography-subtitle">{title}</h1>}
                hasCloseButton={hasCloseButton}
                id={id}
                contentSlot={contentSlot}
                isContentScrollable={false}
                isScrollable={true}
                width={sizes[size]}
                onClose={onClose}
                onOpen={onOpen}
                isDismissibleOutside={isDismissibleOutside}
                isFocusLockDisabled={isFocusLockDisabled}
                footerSlot={
                    showFooter && (
                        <div className={footerClassNames}>
                            <Spacing vertical="small" horizontal="base">
                                <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                                    {showFooter && (
                                        <React.Fragment>
                                            <div className="cmds-g-layout-grouping">
                                                {primaryButton}
                                                {secondaryButton}
                                            </div>
                                            {footerSlot}
                                        </React.Fragment>
                                    )}
                                </div>
                            </Spacing>
                        </div>
                    )
                }
                hasAutoFocus={false}
                ref={dialogRef}
                hasDividers={hasDividers}
            />
        </div>
    );
};

export {ContentDialog};

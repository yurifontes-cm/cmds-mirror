import React from 'react';
import {Dialog} from './Dialog';
import {Spacing} from '@cmds/spacing';
import './ChoiceDialog.scss';
import classNames from 'classnames';

interface ChoiceDialogProps {
    /**
     * Contents of the dialog.
     */
    children: React.ReactNode;
    /**
     * Title for the dialog.
     */
    title: string;
    /**
     * A unique identifier for the component.
     */
    id?: string;
    /**
     * Signals if the close button is present or not.
     */
    hasCloseButton?: boolean;
    /**
     * Signals if the scrolling of the Dialog content is on or off. Can be turned off when popup items such as the [Typeahead](/#/components/typeahead) increase the contents of the Dialog.
     */
    isContentScrollable?: boolean;
    /**
     * Allows the Dialog to be dismissed by clicking the area outside of it.
     */
    isDismissibleOutside?: boolean;
    /**
     * Signals if focus lock is disabled on the component.
     */
    isFocusLockDisabled?: boolean;
    /**
     * Signals if the footer remains fixed at the bottom of the dialog while scrolling.
     */
    isFooterSticky?: boolean;
    /**
     * Enables the entire Dialog to be scrollable. Recommended when there is a large amount of content.
     */
    isScrollable?: boolean;
    /**
     * A hook to fire when the dialog close button is clicked. To be set in the parent component.
     */
    onClose: () => void;
    /**
     * Primary call to action.
     */
    primaryButtonSlot: React.ReactNode;
    /**
     * Secondary action.
     */
    secondaryButtonSlot?: React.ReactNode;
    /**
     * Sets the width of the dialog.
     */
    width?: string;
}

const ChoiceDialog = ({
    title,
    onClose,
    id = 'choice',
    children,
    hasCloseButton,
    isContentScrollable,
    isDismissibleOutside = false,
    isFocusLockDisabled = false,
    isFooterSticky,
    isScrollable,
    width = '652px',
    primaryButtonSlot,
    secondaryButtonSlot
}: ChoiceDialogProps) => {
    return (
        <div
            className={classNames({
            'cmds-choice-dialog': true,
            'cmds-choice-dialog--has-primary-action': Boolean(primaryButtonSlot),
            'cmds-choice-dialog--has-secondary-action': Boolean(secondaryButtonSlot),
            'cmds-choice-dialog--is-footer-sticky': isFooterSticky,
        })}>
            <Dialog
                ariaLabel={title}
                hasCloseButton={hasCloseButton}
                hasDividers={true}
                headingSlot={<h1 className="cmds-typography-subtitle">{title}</h1>}
                isDismissibleOutside={isDismissibleOutside}
                // isContentScrollable={isContentScrollable}
                // isScrollable={isScrollable}
                onClose={onClose}
                id={id}
                isFocusLockDisabled={isFocusLockDisabled}
                width={width}
                contentSlot={<Spacing inside="base">
                    {children}
                </Spacing>}
                footerSlot={<Spacing horizontal="base" vertical="small">
                    <div className="cmds-choice-dialog__actions">
                        {primaryButtonSlot}
                        {secondaryButtonSlot}
                    </div>
                </Spacing>}
            />
        </div>)
}

export {ChoiceDialog};
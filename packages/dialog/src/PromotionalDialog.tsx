import React from 'react';
import {Dialog} from './Dialog';
import classNames from 'classnames';
import './PromotionalDialog.scss';

interface PromotionalDialogProps {
    /**
     * Title for the dialog.
     */
    title: string;
    /**
     * A hook to fire when the close button is clicked. To be set in the parent component.
     */
    onClose: () => void;
    /**
     * Hide `displaySlot` when there is limited horizontal space.
     */
    hideDisplaySlot?: boolean;
    /**
     * Allows the Dialog to be dismissed by clicking the area outside of it.
     */
    isDismissibleOutside?: boolean;
    /**
     * Signals if the close button is present or not.
     */
    hasCloseButton?: boolean;
    /**
     * Allows focus locking to be disabled.
     */
    isFocusLockDisabled?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Sets the desired width of the Dialog. If the viewport width is smaller than the specified width, it will scale down to fit.
     */
    width?: string;
    /**
     * Text contents of the dialog.
     */
    children: React.ReactNode;
    /**
     * Visual contents of the dialog.
     */
    displaySlot?: React.ReactNode;
}

const PromotionalDialog = ({
    children,
    displaySlot,
    hideDisplaySlot,
    id,
    width = '800px',
    title,
    onClose,
    isDismissibleOutside = true,
    isFocusLockDisabled,
    hasCloseButton,
}: PromotionalDialogProps) => {
    return (
        <div
            className={classNames({
                'cmds-promotional-dialog': true,
                'cmds-promotional-dialog--hide-display-slot': hideDisplaySlot,
            })}>
            <Dialog
                ariaLabel={title}
                hasDividers={true}
                isDismissibleOutside={isDismissibleOutside}
                onClose={onClose}
                id={id}
                hasCloseButton={hasCloseButton}
                isFocusLockDisabled={isFocusLockDisabled}
                width={width}
                contentSlot={
                    <div className="cmds-promotional-dialog__layout">
                        {children ? (
                            <div className="cmds-promotional-dialog__layout-slot cmds-promotional-dialog__content-slot">
                                {children}
                            </div>
                        ) : null}
                        {displaySlot ? (
                            <div className="cmds-promotional-dialog__layout-slot cmds-promotional-dialog__promotional-slot">
                                {displaySlot}
                            </div>
                        ) : null}
                    </div>
                }
            />
        </div>
    );
};

export {PromotionalDialog};

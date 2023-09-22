import React from 'react';
import {Dialog} from './Dialog';
import classNames from 'classnames';
import './PromotionalDialog.scss';

interface PromotionalDialogProps {
    title: string;
    onClose: () => void;
    isDismissibleOutside?: boolean;
    isFocusLockDisabled?: boolean;
    id: string;
    width?: string;
    children: React.ReactNode;
    displaySlot?: React.ReactNode;
}

const PromotionalDialog = ({
    children,
    displaySlot,
    id,
    width = '800px',
    title,
    onClose,
    isDismissibleOutside = true,
    isFocusLockDisabled,
}: PromotionalDialogProps) => {
    return (
      <div
          className={classNames({
            'cmds-promotional-dialog': true,
        })}>
            <Dialog
                ariaLabel={title}
                hasDividers={true}
                isDismissibleOutside={isDismissibleOutside}
                onClose={onClose}
                id={id}
                isFocusLockDisabled={isFocusLockDisabled}
                width={width}
                contentSlot={
                    <div className="cmds-promotional-dialog__layout">
                        {children ? <div className="cmds-promotional-dialog__layout-slot cmds-promotional-dialog__content-slot">{children}</div> : null}
                        {displaySlot ? <div className="cmds-promotional-dialog__layout-slot cmds-promotional-dialog__promotional-slot">{displaySlot}</div> : null}
                    </div>
                }
                />
      </div>
    );
}

export {PromotionalDialog};

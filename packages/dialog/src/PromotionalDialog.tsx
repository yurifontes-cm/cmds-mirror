import React, {PropsWithChildren} from 'react';
import {Dialog} from './Dialog';
import classNames from 'classnames';
import './PromotionalDialog.scss';

interface PromotionalDialogProps {
    title: string;
    onClose: () => void;
    isDismissibleOutside?: boolean;
    isFocusLockDisabled?: boolean;
    id: string;
    width: string;
}

const PromotionalDialog = ({id, width = '600px', children, title, onClose, isDismissibleOutside, isFocusLockDisabled}: PropsWithChildren<PromotionalDialogProps>) => {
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
                contentSlot={<React.Fragment>{children}</React.Fragment>}
                />
      </div>
    );
}

export {PromotionalDialog};

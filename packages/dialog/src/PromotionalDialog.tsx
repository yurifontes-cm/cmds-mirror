import React, {PropsWithChildren} from 'react';
import './PromotionalDialog.scss';

interface PromotionalDialogProps {
}

const PromotionalDialog = ({children}: PropsWithChildren<PromotionalDialogProps>) => {
    return (
      <div className="cmds-promotional-dialog">
        Hi there
      </div>
    );
}

export {PromotionalDialog};

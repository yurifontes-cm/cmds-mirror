import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Dialog} from './Dialog';

interface AlertDialogProps {
    /**
     * A unique identifier for the component.
     */
    id?: string;
    /**
     * Text content of the dialog.
     */
    message: React.ReactNode;
    /**
     * Primary call to action.
     */
    primaryButtonSlot: React.ReactNode;
    /**
     * Secondary action.
     */
    secondaryButtonSlot?: React.ReactNode;
    /**
     * Title for the dialog.
     */
    title: string;
}

const AlertDialog = ({title, message, id = 'alert', primaryButtonSlot, secondaryButtonSlot}: AlertDialogProps) => {
    return (
        <div className="cmds-alert-dialog">
            <Dialog
                ariaLabel={title}
                id={id}
                hasCloseButton={false}
                width="640px"
                headingSlot={
                    <h1 className="cmds-typography-subtitle">{title}</h1>
            }
                contentSlot={
                <Spacing horizontal="base" vertical="small">
                    <div>{message}</div>
                </Spacing>
            }
                footerSlot={<Spacing horizontal="base" bottom="base">
                    <div className="cmds-g-layout-grouping">
                        {primaryButtonSlot}
                        {secondaryButtonSlot}
                    </div>
                </Spacing>}
        />
        </div>)
}

export {AlertDialog};
import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Dialog} from './Dialog';

interface AlertDialogProps {
    primaryButtonSlot: React.ReactNode;
    secondaryButtonSlot?: React.ReactNode;
    title: string;
    message: React.ReactNode;
    id?: string;
}

const AlertDialog = ({title, message, id = 'alert', primaryButtonSlot, secondaryButtonSlot}: AlertDialogProps) => {
    return (
        <Dialog
            ariaLabel={title}
            id={id}
            hasCloseButton={false}
            width="640px"
            headingSlot={
            <Spacing horizontal="small" top="small">
                <h1 className="cmds-typography-subtitle">{title}</h1>
            </Spacing>
        }
            contentSlot={
            <Spacing horizontal="large" vertical="medium">
                <div>{message}</div>
            </Spacing>
        }
            footerSlot={<Spacing horizontal="large" bottom="large">
                <div className="cmds-g-layout-grouping">
                    {primaryButtonSlot}
                    {secondaryButtonSlot}
                </div>
            </Spacing>}
    />
    )
}

export {AlertDialog};
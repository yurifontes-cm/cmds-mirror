import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Dialog} from './Dialog';

interface AlertDialogProps {
    primaryButtonSlot: React.ReactNode;
    secondaryButtonSlot?: React.ReactNode;
    title: string;
    descriptionSlot: React.ReactNode;
    id?: string;
}

const AlertDialog = ({title, descriptionSlot, id = 'alert', primaryButtonSlot, secondaryButtonSlot}: AlertDialogProps) => {
    return (
        <Dialog
            ariaLabel={title}
            id={id}
            hasCloseButton={false}
            width="666px"
            headingSlot={
            <Spacing horizontal="small" top="small">
                <h1 className="cmds-title envelope-font-graphik">{title}</h1>
            </Spacing>
        }
            contentSlot={
            <Spacing horizontal="large" vertical="medium">
                {descriptionSlot}
            </Spacing>
        }
            footerSlot={[
            <Spacing horizontal="large" bottom="large">
                <div className="cmds-g-layout-grouping">
                    {primaryButtonSlot}
                    {secondaryButtonSlot}
                </div>
            </Spacing>,
        ]}
    />
    )
}

export {AlertDialog};
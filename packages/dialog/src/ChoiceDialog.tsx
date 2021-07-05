import React from 'react';
import {Dialog} from './Dialog';
import {Spacing} from '@cmds/spacing';

interface ChoiceDialogProps {
    primaryButtonSlot: React.ReactNode;
    secondaryButtonSlot?: React.ReactNode;
    children: React.ReactNode;
    title: string;
    onClose: () => void;
    id?: string;
    isDismissibleOutside?: boolean;
    isFocusLockDisabled?: boolean;
    width?: string;
}

const ChoiceDialog = ({title, onClose, id = 'choice', children, isDismissibleOutside = false, isFocusLockDisabled = false, width = '652px', primaryButtonSlot, secondaryButtonSlot}: ChoiceDialogProps) => {
    return (
        <div className="cmds-choice-dialog">
            <Dialog
                ariaLabel={title}
                hasDividers={true}
                headingSlot={<h1 className="cmds-typography-subtitle">{title}</h1>}
                isDismissibleOutside={isDismissibleOutside}
                onClose={onClose}
                id={id}
                isFocusLockDisabled={isFocusLockDisabled}
                width={width}
                contentSlot={<Spacing inside="medium">
                    {children}
                </Spacing>}
                footerSlot={<Spacing horizontal="medium" bottom="base" top="base">
                    <div className="cmds-g-layout-grouping">
                        {primaryButtonSlot}
                        {secondaryButtonSlot}
                    </div>
                </Spacing>}
            />
        </div>)
}

export {ChoiceDialog};
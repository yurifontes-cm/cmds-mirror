import React, {useEffect} from 'react';
import classNames from 'classnames';
import './Dialog.css';
import {ActionButton} from './../ActionButton';
import {CloseIcon} from '@cmds/icon';

interface DialogProps {
    ariaLabel: string;
    appearance?: 'dialog' | 'takeover';
    contentSlot: React.ReactNode | React.ReactNode[];
    hasCloseButton?: boolean;
    headingSlot?: React.ReactNode | React.ReactNode[];
    id: string;
    onClose: () => void;
    width?: string;
}

const Dialog = ({
    appearance = 'dialog',
    ariaLabel,
    contentSlot,
    hasCloseButton = true,
    headingSlot,
    id,
    onClose,
    width = '500px',
}: DialogProps) => {

    const classList = classNames({
        'cmds-docs-dialog': true,
        [`cmds-docs-dialog--appearance-${appearance}`]: true,
    });

    return (
        <div className={classList}>
            <div
                id={`dialog-${id}`}
                aria-label={ariaLabel}
                aria-modal="true"
                role="dialog"
                className="cmds-docs-dialog__inner-wrapper"
                style={{width: width}}
            >
                <div className="cmds-docs-dialog__inner">
                    {headingSlot && (
                        <header className="cmds-docs-dialog__header">
                            {headingSlot}
                        </header>
                    )}
                    <div className="cmds-docs-dialog__content">
                        {contentSlot}
                    </div>
                    {hasCloseButton &&
                        <div className="cmds-docs-dialog__close-button">
                            <ActionButton onClick={onClose}>
                                <CloseIcon size="base" />
                            </ActionButton>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
};

export {Dialog};

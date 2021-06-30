import React, {useState} from 'react';
import {Dialog} from '@cmds/dialog';
import {Spacing} from '@cmds/spacing';
import classNames from 'classnames';
import './CreateDialog.scss';
import {TooltipPopover} from '@cmds/tooltip';

export interface CreateDialogPanel {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
    tooltipText?: string;
}

interface CreateDialogProps {
    panels: CreateDialogPanel[];
    onClose: () => void;
}

const CreateDialog = ({panels, onClose}: CreateDialogProps) => {

    return (
        <div
            className={classNames({
                'cmds-create-dialog': true,
                [`cmds-create-dialog--items-${panels.length}`]: true,
            })}>

                <Dialog
                    ariaLabel="What do you want to create?"
                    id="create-dialog"
                    onClose={onClose}
                    headingSlot={
                        <div style={{paddingBottom: '1.5rem'}}>
                            <h1 className="cmds-typography-subtitle">What do you want to create?</h1>
                        </div>
                    }
                    contentSlot={
                        <div
                            style={{
                                borderTop: '1px solid #e9ebef',
                            }}>
                            <Spacing inside="medium" bottom="large">
                                <legend className="cmds-g-visuallyhidden">What do you want to create?</legend>
                                <div className="cmds-create-dialog__content">
                                    {panels.map((item) => {
                                        return (
                                            <div key={item.id} className="c-dialog-card">
                                                <button disabled={item.disabled} id={item.id} className="c-dialog-card__button" type="button" onClick={item.onClick}>
                                                    <div className="c-dialog-card__icon">{item.icon}</div>
                                                    <div className="c-dialog-card__content">
                                                        <h2 className="c-dialog-card__title">{item.title}</h2>
                                                        <p className="c-dialog-card__description cmds-font-size--small">{item.description}</p>
                                                    </div>
                                                </button>
                                                {item.tooltipText ? (
                                                    <div className="c-dialog-card__infotip">
                                                        <TooltipPopover
                                                            id={`dialog-card-tooltip-${item.id}`}
                                                            type="infotip"
                                                            arrowPosition="bottom-center"
                                                            width="auto">
                                                            <div>{item.tooltipText}</div>
                                                        </TooltipPopover>
                                                    </div>
                                                ) : null}
                                            </div>
                                        );
                                    })}
                                </div>
                            </Spacing>
                        </div>
                    }
                />
        </div>
    );
};

export {CreateDialog};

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
    title?: string;
}

const CreateDialog = ({panels, onClose, title = 'What do you want to create?'}: CreateDialogProps) => {

    return (
        <div
            className={classNames({
                'cmds-create-dialog': true,
                [`cmds-create-dialog--panels-${panels.length}`]: true,
            })}>

                <Dialog
                    ariaLabel={title}
                    id="create-dialog"
                    onClose={onClose}
                    isDismissibleOutside={true}
                    headingSlot={
                            <h1 className="cmds-typography-subtitle">{title}</h1>
                    }
                    contentSlot={
                        <div
                            className="cmds-create-dialog__content">
                            <Spacing inside="medium" bottom="large">
                                <legend className="cmds-g-visuallyhidden">{title}</legend>
                                <div className="cmds-create-dialog__content-inner">
                                    {panels.map((panel) => {
                                        return (
                                            <div
                                                key={panel.id} className={classNames({
                                                'cmds-create-dialog__panel': true,
                                                'is-disabled': panel.disabled,
                                            })}>
                                                <button disabled={panel.disabled} id={panel.id} className="cmds-create-dialog__panel-button" type="button" onClick={panel.onClick}>
                                                    <div className="cmds-create-dialog__panel-icon">{panel.icon}</div>
                                                    <div className="cmds-create-dialog__panel-content">
                                                        <h2 className="cmds-create-dialog__panel-title">{panel.title}</h2>
                                                        <p className="cmds-create-dialog__panel-description cmds-font-size--small">{panel.description}</p>
                                                    </div>
                                                </button>
                                                {panel.tooltipText ? (
                                                    <div className="cmds-create-dialog__panel-infotip">
                                                        <TooltipPopover
                                                            id={`create-dialog-panel-tooltip-${panel.id}`}
                                                            type="infotip"
                                                            arrowPosition="bottom-center"
                                                            width="auto">
                                                            <div>{panel.tooltipText}</div>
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

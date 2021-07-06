import React from 'react';
import {Dialog} from './Dialog';
import {Spacing} from '@cmds/spacing';
import classNames from 'classnames';
import {TooltipPopover} from '@cmds/tooltip';
import './CreateDialog.scss';

export interface CreateDialogPanel {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    onClick: () => void;
    isDisabled?: boolean;
    tooltipText?: string;
}

interface CreateDialogProps {
    panels: CreateDialogPanel[];
    onClose: () => void;
    title?: string;
    id?: string;
}

const CreateDialog = ({panels, id = 'create', onClose, title = 'What do you want to create?'}: CreateDialogProps) => {

    return (
        <div
            className={classNames({
                'cmds-create-dialog': true,
                [`cmds-create-dialog--panels-${panels.length}`]: true,
            })}>

                <Dialog
                    ariaLabel={title}
                    id={id}
                    hasCloseButton={true}
                    onClose={onClose}
                    isDismissibleOutside={true}
                    headingSlot={
                            <h1 className="cmds-typography-subtitle">{title}</h1>
                    }
                    contentSlot={
                        <div
                            className="cmds-create-dialog__content">
                            <Spacing inside="medium">
                                <legend className="cmds-g-visuallyhidden">{title}</legend>
                                <div className="cmds-create-dialog__content-inner">
                                    {panels.map((panel) => {
                                        return (
                                            <div
                                                key={panel.id} className={classNames({
                                                'cmds-create-dialog__panel': true,
                                                'is-disabled': panel.isDisabled,
                                                [`qa-cmds-create-dialog-panel-${panel.id}`]: true,
                                            })}>
                                                <button
                                                    className={classNames({
                                                    'cmds-create-dialog__panel-button': true,
                                                    [`qa-cmds-create-dialog-panel-button-${panel.id}`]: true,
                                                })} disabled={panel.isDisabled} id={panel.id} type="button" onClick={panel.onClick}>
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

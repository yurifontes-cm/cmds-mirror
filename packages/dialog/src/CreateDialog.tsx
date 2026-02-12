import React from 'react';

import classNames from 'classnames';

import {Lozenge} from '@cmds/lozenge';
import {Spacing} from '@cmds/spacing';
import {TooltipPopover} from '@cmds/tooltip';

import {CreateDialogPanel} from './CreateDialogPanelType';
import {Dialog} from './Dialog';

import './CreateDialog.scss';

interface CreateDialogProps {
    /**
     * A unique identifier for the component.
     */
    id?: string;
    /**
     * Signals if the close button is present or not.
     */
    hasCloseButton?: boolean;
    /**
     * Allows the Dialog to be dismissed by clicking the area outside of it.
     */
    isDismissibleOutside?: boolean;
    /**
     * A hook to fire when the dialog close button is clicked. To be set in the parent component.
     */
    onClose: () => void;
    /**
     * Inside panels for the dialog.
     */
    panels: CreateDialogPanel[];
    /**
     * Title for the dialog.
     */
    title?: string;
}

const CreateDialog = ({
    panels,
    id = 'create',
    hasCloseButton = true,
    isDismissibleOutside = true,
    onClose,
    title = 'What do you want to create?',
}: CreateDialogProps) => {
    return (
        <div
            className={classNames({
                'cmds-create-dialog': true,
                [`cmds-create-dialog--panels-${panels.length}`]: true,
            })}>
            <Dialog
                ariaLabel={title}
                id={id}
                hasCloseButton={hasCloseButton}
                onClose={onClose}
                isDismissibleOutside={isDismissibleOutside}
                headingSlot={<h1 className="cmds-typography-subtitle">{title}</h1>}
                contentSlot={
                    <div className="cmds-create-dialog__content">
                        <Spacing inside="base">
                            <legend className="cmds-g-visuallyhidden">{title}</legend>
                            <div className="cmds-create-dialog__content-inner">
                                {panels.map((panel) => {
                                    return (
                                        <div
                                            key={panel.id}
                                            className={classNames({
                                                'cmds-create-dialog__panel': true,
                                                'is-disabled': panel.isDisabled,
                                                [`qa-cmds-create-dialog-panel-${panel.id}`]: true,
                                            })}>
                                            {panel.lozengeText ? (
                                                <span className="cmds-create-dialog__lozenge-positioner">
                                                    <Lozenge appearance="dark" isUppercase={false}>
                                                        {panel.lozengeText}
                                                    </Lozenge>
                                                </span>
                                            ) : null}
                                            <button
                                                className={classNames({
                                                    'cmds-create-dialog__panel-button': true,
                                                    [`qa-cmds-create-dialog-panel-button-${panel.id}`]: true,
                                                })}
                                                disabled={panel.isDisabled}
                                                id={panel.id}
                                                type="button"
                                                onClick={panel.onClick}>
                                                <span className="cmds-create-dialog__panel-icon">{panel.icon}</span>
                                                <span className="cmds-create-dialog__panel-content">
                                                    <span className="cmds-create-dialog__panel-title">
                                                        {panel.title}
                                                    </span>
                                                    <p className="cmds-create-dialog__panel-description cmds-font-size--small">
                                                        {panel.description}
                                                    </p>
                                                </span>
                                            </button>
                                            {panel.tooltipText ? (
                                                <span className="cmds-create-dialog__panel-infotip">
                                                    <TooltipPopover
                                                        id={`create-dialog-panel-tooltip-${panel.id}`}
                                                        type="infotip"
                                                        arrowPosition="bottom-center"
                                                        width="auto">
                                                        <div>{panel.tooltipText}</div>
                                                    </TooltipPopover>
                                                </span>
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

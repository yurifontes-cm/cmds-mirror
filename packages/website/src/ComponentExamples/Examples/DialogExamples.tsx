import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Dialog} from '@cmds/dialog';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const DialogExamplePreview = ({componentProps}: ComponentProps) => {
    const [isDialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <Button id="alert-dialog" onClick={() => setDialogActive(true)}>Open dialog example</Button>
            {isDialogActive && (
                <Dialog
                    {...componentProps}
                    headingSlot={<h1 className="cmds-font-size--large">Are you sure you want to delete this list?</h1>}
                    contentSlot={
                        componentProps.hasDividers ? (
                            <Spacing inside="medium" between="medium">
                                <div>You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers. This will not affect the same subscribers in any other lists, even if they use the same email. This action cannot be undone.</div>
                                <div>Are you sure you want to do this?</div>
                                <Choice label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers" id="remove" type="checkbox" />
                            </Spacing>
                        ) : (
                            <Spacing inside="medium">
                                The list <strong>1a COVID-19 New South Wales</strong> will be deleted.
                            </Spacing>
                        )
                    }
                    width="666px"
                    onClose={() => setDialogActive(false)}
                    actionSlot={componentProps.hasActions ? [
                        {
                            appearance: 'primary',
                            text: 'Delete list',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                        {
                            appearance: 'link',
                            text: 'No, cancel',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                    ] : undefined}
                />
            )}
        </React.Fragment>
    );
}

interface DialogStateProps {
    hasActions?: boolean;
}

const DialogExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {hasActions} = stateProps as DialogStateProps;

    const bridgingStateProps = {
        ...stateProps,
        actionSlot: hasActions,
    };


    const codeSampleConfig = {
        componentName: `Dialog`,
        implicitProperties: {
            actionSlot: false,
            hasCloseButton: true,
            hasDividers: false,
        },
        defaultProperties: `id="alert-dialog"
            ariaLabel="Delete list"
            headingSlot={<h1 className="cmds-font-size--large">Are you sure you want to delete this list?</h1>}
            contentSlot={
                <Spacing inside="medium" between="medium">
                    <div>You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its subscribers. This will not affect the same subscribers in any other lists, even if they use the same email. This action cannot be undone.</div>
                    <div>Are you sure you want to do this?</div>
                    <Choice label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers" id="remove" type="checkbox" />
                </Spacing>
            }
            width="666px"`,
        wrapper: `const DialogWrapper = () => {
    const [isDialogActive, setDialogActive] = useState(false);

    // Trigger the dialog in the return function and show the dialog with isDialogActive
    // For example, with a button
    // <Button onClick={() => setDialogActive(true)}>Open dialog</Button>`,
        conditionalProperties: {
            appearance: {
                takeover: {
                    appearance: 'takeover'
                }
            },
            isDismissibleOutside: {
                true: {
                    isDismissibleOutside: [true],
                },
            },
            actionSlot: {
                true: {
                    actionSlot: `[
                {
                    appearance: 'primary',
                    text: 'Yes',
                    onClick: () => {
                        setDialogActive(false);
                    },
                },
                {
                    appearance: 'link',
                    text: 'Cancel',
                    onClick: () => {
                        setDialogActive(false);
                    },
                },
            ]`
                }
            },
            hasCloseButton: {
                false: {
                    hasCloseButton: [false],
                }
            },
            hasDividers: {
                true: {
                    hasDividers: [true]
                },
            }
        },
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {
                    appearance: ['dialog']
                },
            },
            actionSlot: {
                type: 'function',
                disabledBy: {
                    actionSlot: [false],
                },
            },
            hasCloseButton: {
                type: 'function',
                disabledBy: {
                    hasCloseButton: [true]
                }
            },
            hasDividers: {
                type: 'function',
                disabledBy: {}
            },
            isDismissibleOutside: {
                type: 'boolean',
                disabledBy: {
                    isDismissibleOutside: [false],
                },
            },
            isFullScreenHeight: {
                type: 'boolean',
                disabledBy: {
                    isFullScreenHeight: [false],
                },
            },
        }
    }

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                disclaimerText="* Your changes to the configuration will be visible when you click the button again to open the dialog."
                onPropChange={(change) => onSetStateProps(change)}
                id="dialog"
                defaultProps={
                    {
                        appearance: 'dialog',
                        hasActions: true,
                        hasCloseButton: true,
                    }
                }
                attributesData={
                    {
                        'Appearance': [
                            {
                                type: 'choice',
                                propName: 'appearance',
                                value: 'dialog',
                                displayName: 'Dialog (default)',
                            },
                            {
                                type: 'choice',
                                propName: 'appearance',
                                value: 'takeover',
                                displayName: 'Takeover',
                            },
                        ],
                        'Dialog contents': [
                            {
                                type: 'boolean',
                                propName: 'hasDividers',
                                value: false,
                                displayName: 'Dividers',
                            },
                            {
                                type: 'boolean',
                                propName: 'isFullScreenHeight',
                                value: false,
                                displayName: 'Full screen height',
                            },
                            {
                                type: 'boolean',
                                propName: 'hasActions',
                                value: true,
                                displayName: 'Show actions',
                            },
                        ],
                        'Attributes': [
                            {
                                type: 'boolean',
                                propName: 'hasCloseButton',
                                value: true,
                                displayName: 'Dismissible',
                            },
                            {
                                type: 'boolean',
                                propName: 'isDismissibleOutside',
                                value: false,
                                displayName: 'Dismissible outside',
                            },
                        ],
                    }
                }
                component={(componentProps) => <DialogExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {DialogExamples};

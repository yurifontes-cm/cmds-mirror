import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ActionBar} from '@cmds/action-bar';
import {ActionBarButton} from '@cmds/action-bar';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {CopyIcon, DeleteIcon, PreviewIcon, TagIcon} from '@cmds/icon';
import {Dialog} from '@cmds/dialog';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Description',
        id: 'description',
        type: 'union',
        values: [
            {
                name: 'Description only',
                id: 'descOnly',
            },
            {
                name: 'With link button',
                id: 'hasButton',
            },
        ],
    },
    {
        name: 'Actions',
        id: 'actionType',
        type: 'union',
        values: [
            {
                name: 'Buttons',
                id: 'button',
            },
            {
                name: 'With inline dialog',
                id: 'inlineDialog',
            },
            {
                name: 'With dialog (click Delete button)',
                id: 'dialog',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'previewButton',
        value: false,
        override: {
            previewButton: null,
        },
    },
    {
        prop: 'noIconButton',
        value: false,
        override: {
            noIconButton: null,
        },
    },
    {
        prop: 'copyButton',
        value: false,
        override: {
            copyButton: null,
        },
    },
    {
        prop: 'deleteButton',
        value: false,
        override: {
            deleteButton: null,
        },
    },
    {
        prop: 'description',
        value: 'hasButton',
        override: {
            description: null,
        },
    },
    {
        prop: 'description',
        value: 'descOnly',
        override: {
            description: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ActionBarExamples = () => {
    const [isInlineDialogOpen, setInlineDialogOpen] = useState(true);
    const [inlineDialogOffset, setInlineDialogOffset] = useState({
        top: '60px',
        bottom: 'auto',
        right: '0',
        left: 'auto',
    });
    const [dialogActive, setDialogActive] = useState(false);

    const [exampleState, setExampleState] = useState<any>({
        description: 'hasButton',
        actionType: 'button',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const actionSlotButtons = [
        <ActionBarButton
            icon={<CopyIcon size="base" />}
            text="Copy"
            onClick={() => {
                console.log('Copy button clicked');
            }}
        />,
        <ActionBarButton
            icon={<DeleteIcon size="base" />}
            text="Delete"
            onClick={() => {
                console.log('Delete button clicked');
            }}
        />,
    ];

    const actionSlotInlineDialog = [
        <ActionBarButton
            icon={<CopyIcon size="base" />}
            text="Copy"
            onClick={() => {
                console.log('Copy button clicked');
            }}
        />,
        <InlineDialog
            onClose={() => {
                setInlineDialogOpen(false);
            }}
            onTriggerClick={(openState) => {
                setInlineDialogOpen(openState);
            }}
            buttonSlot={
                <ActionBarButton
                    icon={<TagIcon size="base" />}
                    text="Tag"
                    onClick={() => {
                        console.log('Tag button clicked');
                    }}
                />
            }
            contentSlot={
                <Spacing inside="base">
                    <Choice
                        id="shopping"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🛍 Shopping"
                    />
                    <Choice
                        id="newsletters"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🗞 Newsletters"
                    />
                    <Choice
                        id="cooking"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🥘 Cooking"
                    />
                </Spacing>
            }
            offset={inlineDialogOffset}
            isDialogControlledOpen={isInlineDialogOpen}
            id="dialog-examplepreview"
        />,
    ];

    const actionSlotDialog = [
        <React.Fragment>
            <button
                className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                onClick={() => {
                    setDialogActive(true);
                }}>
                <DeleteIcon size="base" />
                <span>Delete</span>
            </button>
            {dialogActive && (
                <Dialog
                    appearance="dialog"
                    onClose={() => setDialogActive(false)}
                    headingSlot={<h1 className="cmds-font-size--large">Delete ‘dancing with a ghost (copy 6)’?</h1>}
                    contentSlot={
                        <Spacing inside="medium" between="medium">
                            <div>
                                You can restore this campaign from the <strong>Deleted</strong> view for 30 days after
                                deletion.
                            </div>
                        </Spacing>
                    }
                    actionSlot={[
                        {
                            appearance: 'primary',
                            text: 'Yes, delete',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                        {
                            appearance: 'link-secondary',
                            text: 'No, keep',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        },
                    ]}
                />
            )}
        </React.Fragment>,
    ];

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        minWidth={550}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <ActionBar
                                    descriptionSlot={
                                        <React.Fragment>
                                            <div>1 campaign selected</div>
                                            {exampleState.description === 'hasButton' && (
                                                <div>
                                                    <Button
                                                        appearance="link"
                                                        onClick={() => {
                                                            console.log('Clicked the action');
                                                        }}>
                                                        Select all
                                                    </Button>
                                                </div>
                                            )}
                                        </React.Fragment>
                                    }
                                    actionSlot={
                                        (exampleState.actionType === 'button' && actionSlotButtons) ||
                                        (exampleState.actionType === 'inlineDialog' && actionSlotInlineDialog) ||
                                        (exampleState.actionType === 'dialog' && actionSlotDialog)
                                    }
                                />
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="Button"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {ActionBar, ActionBarButton} from '@cmds/action-bar';
import {Button} from '@cmds/button';
import {CopyIcon, DeleteIcon} from '@cmds/icon';
import {InlineDialog} from '@cmds/inline-dialog';

const Example = () => {
                    ${
                        exampleState.actionType === 'inlineDialog'
                            ? `const [isInlineDialogOpen, setInlineDialogOpen] = useState(false);
const [inlineDialogOffset, setInlineDialogOffset] = useState({
    top: '60px',
    bottom: 'auto',
    right: '0',
    left: 'auto',
});

`
                            : ''
                    }${
                    exampleState.actionType === 'dialog'
                        ? `const [dialogActive, setDialogActive] = useState(false);

`
                        : ''
                }
return (
    <ActionBar
        descriptionSlot={${
            exampleState.description === 'descOnly'
                ? `
            <div>1 campaign selected</div>`
                : ''
        } ${
                    exampleState.description === 'hasButton'
                        ? `
            <React.Fragment>
                <div>1 campaign selected</div>
                <div>
                    <Button
                        appearance="link"
                        onClick={() => {
                            console.log('Clicked the action');
                        }}>
                        Select all
                    </Button>
                </div>
            </React.Fragment>`
                        : ''
                }
        }
        actionSlot={[${
            exampleState.actionType === 'button'
                ? `
            <ActionBarButton
                icon={<CopyIcon size="base" />}
                text="Copy"
                onClick={() => {
                    console.log('Copy button clicked');
                }}
            />,
            <ActionBarButton
                icon={<DeleteIcon size="base" />}
                text="Delete"
                onClick={() => {
                    console.log('Delete button clicked');
                }}
            />`
                : ''
        } ${
                    exampleState.actionType === 'inlineDialog'
                        ? `
            <ActionBarButton
                icon={<CopyIcon size="base" />}
                text="Copy"
                onClick={() => {
                    console.log('Copy button clicked');
                }}
            />,
            <InlineDialog
                onClose={() => {
                    setInlineDialogOpen(false);
                }}
                onTriggerClick={(openState) => {
                    setInlineDialogOpen(openState);
                }}
                buttonSlot={
                    <ActionBarButton
                        icon={<TagIcon size="base" />}
                        text="Tag"
                        onClick={() => {
                            console.log('Tag button clicked');
                        }}
                    />
                }
                contentSlot={
                    <Spacing inside="base">
                        <Choice
                            id="shopping"
                            name="tag-name"
                            onChange={() => {
                                console.log('Option clicked');
                            }}
                            type="checkbox"
                            label="🛍 Shopping"
                        />
                        <Choice
                            id="newsletters"
                            name="tag-name"
                            onChange={() => {
                                console.log('Option clicked');
                            }}
                            type="checkbox"
                            label="🗞 Newsletters"
                        />
                        <Choice
                            id="cooking"
                            name="tag-name"
                            onChange={() => {
                                console.log('Option clicked');
                            }}
                            type="checkbox"
                            label="🥘 Cooking"
                        />
                    </Spacing>
                }
                offset={inlineDialogOffset}
                isDialogControlledOpen={isInlineDialogOpen}
                id="action-bar-inline-dialog-preview"
            />`
                        : ''
                } ${
                    exampleState.actionType === 'dialog'
                        ? `
            <React.Fragment>
                <button
                    className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                    onClick={() => {
                        setDialogActive(true);
                    }}
                >
                    <DeleteIcon size="base" />
                    <span>Delete</span>
                </button>
                {dialogActive && (
                    <Dialog
                        appearance="dialog"
                        onClose={() => setDialogActive(false)}
                        headingSlot={
                            <h1 className="cmds-font-size--large">
                                Delete ‘dancing with a ghost (copy 6)’?
                            </h1>
                        }
                        contentSlot={
                            <Spacing inside="medium" between="medium">
                                <div>
                                    You can restore this campaign from the <strong>Deleted</strong> view
                                    for 30 days after deletion.
                                </div>
                            </Spacing>
                        }
                        actionSlot={[
                            {
                                appearance: 'primary',
                                text: 'Yes, delete',
                                onClick: () => {
                                    setDialogActive(false);
                                },
                            },
                            {
                                appearance: 'link-secondary',
                                text: 'No, keep',
                                onClick: () => {
                                    setDialogActive(false);
                                },
                            },
                        ]}
                    />
                )}
            </React.Fragment>`
                        : ''
                }
        ]}
    />);
}

export {Example};`}
            />
        </div>
    );
};

export {ActionBarExamples};

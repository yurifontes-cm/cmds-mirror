import React, {useState} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {Checkbox} from '@cmds/checkbox';
import {ArrowDownIcon, CopyIcon, DeleteIcon, PreviewIcon, TagIcon} from '@cmds/icon';
import {Dialog} from '@cmds/dialog';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {ActionBar} from '../src/ActionBar';
import {ActionBarButton} from '../src/ActionBarButton';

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
                name: 'Many Buttons',
                id: 'manyButtons',
            },
            {
                name: 'With inline dialog',
                id: 'inlineDialog',
            },
            {
                name: 'With dialog (click Delete button)',
                id: 'dialog',
            },
            {
                name: 'With another div',
                id: 'actionDiv',
            },
            {
                name: 'ActionBarButtons within divs',
                id: 'withinDivs',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dark mode theme',
                id: 'darkModeTheme',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        description: 'hasButton',
        actionType: 'button',
    },
};

const InteractiveExample = ({controlState: exampleState}) => {
    const [isInlineDialogOpen, setInlineDialogOpen] = useState(true);
    const [inlineDialogOffset, setInlineDialogOffset] = useState({
        top: '60px',
        bottom: 'auto',
        right: '0',
        left: 'auto',
    });
    const [dialogActive, setDialogActive] = useState(false);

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
        ,
        <ActionBarButton
            icon={<PreviewIcon size="base" />}
            text="Preview"
            onClick={() => {
                console.log('preview button clicked');
            }}
        />,
    ];

    const manyActionSlotButtons = [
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
        <ActionBarButton
            icon={<PreviewIcon size="base" />}
            text="Preview"
            onClick={() => {
                console.log('preview button clicked');
            }}
        />,
        <div>
            <ActionBarButton
                icon={<TagIcon size="base" />}
                text="tags"
                onClick={() => {
                    console.log('tag button clicked');
                }}
            />
        </div>,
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
                    <Checkbox
                        id="shopping"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🛍 Shopping"
                    />
                    <Checkbox
                        id="newsletters"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🗞 Newsletters"
                    />
                    <Checkbox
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
            <ActionBarButton
                icon={<DeleteIcon size="base" />}
                text="Delete"
                onClick={() => {
                    setDialogActive(true);
                }}
            />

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

    const actionDiv = [
        <ActionBarButton
            icon={<CopyIcon size="base" />}
            text="Copy"
            onClick={() => {
                console.log('Copy button clicked');
            }}
        />,
        <div>
            <button>div with button 😊</button>
        </div>,
        <div>
            <ActionBarButton icon={<ArrowDownIcon size="base" />} text="div w/ ActionBarButton 😊" />
        </div>,
    ];

    const withinDivs = [
        <div>
            <ActionBarButton
                icon={<CopyIcon size="base" />}
                text="Copy"
                onClick={() => {
                    console.log('Copy button clicked');
                }}
            />
        </div>,
        <div>
            <ActionBarButton icon={<ArrowDownIcon size="base" />} text="ellooo" />
        </div>,
        <div>
            <ActionBarButton icon={<ArrowDownIcon size="base" />} text="The 1975" />
        </div>,
    ];

    return (
        <div
            className={classNames({
                'c-preview-dark-mode': exampleState.darkModeTheme,
            })}
            style={{width: '100%'}}
        >
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>1 campaign selected</div>
                        {exampleState.description === 'hasButton' && (
                            <div>
                                <Button
                                    id="select-all"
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
                    (exampleState.actionType === 'manyButtons' && manyActionSlotButtons) ||
                    (exampleState.actionType === 'inlineDialog' && actionSlotInlineDialog) ||
                    (exampleState.actionType === 'dialog' && actionSlotDialog) ||
                    (exampleState.actionType === 'actionDiv' && actionDiv) ||
                    (exampleState.actionType === 'withinDivs' && withinDivs)
                }
            />
        </div>
    );
};

const getActionSlotOutput = {
    button: `[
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
        />
    ]`,
    inlineDialog: `[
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
                    <Checkbox
                        id="shopping"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🛍 Shopping"
                    />
                    <Checkbox
                        id="newsletters"
                        name="tag-name"
                        onChange={() => {
                            console.log('Option clicked');
                        }}
                        type="checkbox"
                        label="🗞 Newsletters"
                    />
                    <Checkbox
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
    ]`,
    dialog: `[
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
        </React.Fragment>,
    ]`,
};

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => {
            return `<ActionBar
    descriptionSlot={
        <React.Fragment>
            <div>1 campaign selected</div> ${
                controlState.description === 'hasButton'
                    ? `
            <div>
                <ActionBarButton
                    text="Select all"
                    onClick={() => {
                        console.log('Clicked the action');
                    }}
                />
            </div>`
                    : ''
            }
        </React.Fragment>
    }
    actionSlot={${getActionSlotOutput[controlState.actionType]}}
/>`;
        },
    },
];

export {examples};

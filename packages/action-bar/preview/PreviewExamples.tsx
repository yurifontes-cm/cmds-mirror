import React, {useState} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {UserCheckIcon, CopyIcon, DeleteIcon, PreviewIcon, TagIcon} from '@cmds/icon';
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

const withInlineDialog = () => {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [dialogOffset, setDialogOffset] = useState({
        top: '60px',
        bottom: 'auto',
        right: 'auto',
        left: 'auto',
    });
    const [dialogActive, setDialogActive] = useState(false);

    return (
        <ActionBar
            descriptionSlot={
                <React.Fragment>
                    <div>2 campaigns selected</div>
                    <div>
                        <Button
                            appearance="link"
                            onClick={() => {
                                console.log('Clicked the action');
                            }}>
                            Deselect all
                        </Button>
                    </div>
                </React.Fragment>
            }
            actionSlot={[
                <ActionBarButton
                    disabled={true}
                    icon={<UserCheckIcon size="base" />}
                    text="Move to Active"
                    onClick={() => {
                        console.log('active user clicked');
                    }}
                />,
                <ActionBarButton
                    icon={<PreviewIcon size="base" />}
                    text="Preview"
                    onClick={() => {
                        console.log('preview clicked');
                    }}
                />,
                <InlineDialog
                    onClose={() => {
                        setDialogOpen(false);
                    }}
                    onTriggerClick={(openState) => {
                        setDialogOpen(openState);
                    }}
                    buttonSlot={
                        <ActionBarButton
                            icon={<TagIcon size="base" />}
                            text="Tag"
                            onClick={() => {
                                console.log('Tag button clicked');
                            }}
                        />

                        // <button
                        //     className={classNames({
                        //         'cmds-action-bar__button': true,
                        //         'cmds-g-layout-grouping': true,
                        //         'cmds-g-layout-grouping--tiny': true,
                        //         'is-active': isDialogOpen,
                        //     })}
                        //     onClick={() => {
                        //         console.log('button clicked');
                        //     }} // your own function
                        // >
                        //     <CopyIcon size="base" />
                        //     <span>Copy</span>
                        // </button>
                    }
                    contentSlot={
                        <Spacing inside="base">
                            <Choice
                                id="lists"
                                name="recipient-type"
                                onChange={() => {
                                    console.log('button clicked');
                                }} // your own function
                                type="checkbox"
                                label="Lists"
                            />
                            <Choice
                                id="segments"
                                name="recipient-type"
                                onChange={() => {
                                    console.log('button clicked');
                                }} // your own function
                                type="checkbox"
                                label="Segments"
                            />
                            <Choice
                                id="engagement-segments"
                                name="recipient-type"
                                onChange={() => {
                                    console.log('button clicked');
                                }} // your own function
                                type="checkbox"
                                label="Engagement segments"
                            />
                        </Spacing>
                    }
                    offset={dialogOffset}
                    isDialogControlledOpen={isDialogOpen}
                    id="dialog-examplepreview"
                />,
                <React.Fragment>
                    <button
                        className={classNames({
                            'cmds-action-bar__button': true,
                            'cmds-g-layout-grouping': true,
                            'cmds-g-layout-grouping--tiny': true,
                        })}
                        onClick={() => {
                            setDialogActive(true);
                        }} // your own function
                    >
                        <DeleteIcon size="base" />
                        <span>Delete</span>
                    </button>
                    {dialogActive && (
                        <Dialog
                            appearance="dialog"
                            hasDividers={true}
                            onClose={() => setDialogActive(false)} // use a hook
                            headingSlot={
                                <h1 className="cmds-font-size--large">Are you sure you want to delete this list?</h1>
                            }
                            contentSlot={
                                <Spacing inside="medium" between="medium">
                                    <div>
                                        You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of
                                        its subscribers. This will not affect the same subscribers in any other lists,
                                        even if they use the same email. This action cannot be undone.
                                    </div>
                                    <Choice
                                        label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                                        id="remove"
                                        name="example-dialog-delete"
                                        type="checkbox"
                                        onChange={() => {
                                            console.log('Choice clicked');
                                        }}
                                    />
                                </Spacing>
                            }
                            actionSlot={[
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
                            ]}
                        />
                    )}
                </React.Fragment>,
            ]}
        />
    );
};

const controlSetup = {
    controls,
    defaultState: {
        description: 'hasButton',
        actionType: 'button',
    }
}


const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div>w</div>
    )
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'All',
        category: 'Default',
        component: () => (
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <Button
                                appearance="link"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}>
                                Select All
                            </Button>
                        </div>
                    </React.Fragment>
                }
                actionSlot={[
                    <button
                        className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                        onClick={() => {
                            console.log('button clicked');
                        }} // your own function
                    >
                        <CopyIcon size="base" />
                        <span>Copy</span>
                    </button>,
                    <button
                        className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                        onClick={() => {
                            console.log('button clicked');
                        }} // your own function
                    >
                        <DeleteIcon size="base" />
                        <span>Delete</span>
                    </button>,
                ]}
            />
        ),
    },
    {
        name: 'With InlineDialog and Dialog',
        category: 'Default',
        component: withInlineDialog,
    },
];

export {examples};

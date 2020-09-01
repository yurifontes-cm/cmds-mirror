import React, {useState} from 'react';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {CopyIcon, DeleteIcon, PreviewIcon} from '@cmds/icon';
import {Dialog} from '@cmds/dialog';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';
import {ActionBar} from '../src/ActionBar';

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
            actionSlot={
                <Button
                    appearance="link"
                    onClick={() => {
                        console.log('Clicked the action');
                    }}>
                    Select All
                </Button>
            }
            buttonGroup={[
                <button
                    className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                    onClick={() => {
                        console.log('button clicked');
                    }} // your own function
                >
                    <PreviewIcon size="base" />
                    <span>Preview</span>
                </button>,
                <InlineDialog
                    onClose={() => {
                        setDialogOpen(false);
                    }}
                    onTriggerClick={(openState) => {
                        setDialogOpen(openState);
                    }}
                    triggerButtonSlot={
                        <button
                            className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                            onClick={() => {
                                console.log('button clicked');
                            }} // your own function
                        >
                            <CopyIcon size="base" />
                            <span>Copy</span>
                        </button>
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
                        className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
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
            descriptionSlot="this is description"
        />
    );
};

const examples = [
    {
        name: 'All',
        category: 'Default',
        component: () => (
            <ActionBar
                actionSlot={
                    <Button
                        appearance="link"
                        onClick={() => {
                            console.log('Clicked the action');
                        }}>
                        Select All
                    </Button>
                }
                buttonGroup={[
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
                    // {
                    //     icon: <CopyIcon size="base" />,
                    //     text: 'Copy',
                    //     action: () => {
                    //         console.log('Copied');
                    //     },
                    // },
                    // {
                    //     icon: <DeleteIcon size="base" />,
                    //     text: 'Remove',
                    //     action: () => {
                    //         console.log('Removed');
                    //     },
                    // },
                ]}
                descriptionSlot="this is description"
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

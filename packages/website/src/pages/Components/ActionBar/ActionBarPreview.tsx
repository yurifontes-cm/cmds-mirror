import React, {useState} from 'react';
import {ActionBar} from '@cmds/action-bar';
import {ActionBarButton} from '@cmds/action-bar';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {CopyIcon, DeleteIcon, TagIcon} from '@cmds/icon';
import {Dialog} from '@cmds/dialog';
import {InlineDialog} from '@cmds/inline-dialog';
import {Spacing} from '@cmds/spacing';

const ActionBarPreview = () => {
    const [isInlineDialogOpen, setInlineDialogOpen] = useState(isInlineDialogOpen);
    const [inlineDialogOffset, setInlineDialogOffset] = useState({
        top: '60px',
        bottom: 'auto',
        right: '0',
        left: 'auto',
    });
    const [dialogActive, setDialogActive] = useState(false);

    return (
        <React.Fragment>
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>1 campaign selected</div>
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
                    <ActionBarButton
                        icon={<CopyIcon size="base" />}
                        text="Copy"
                        onClick={() => {
                            console.log('Copy button clicked');
                        }}
                    />,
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
                    <InlineDialog
                        onClose={() => {
                            setInlineDialogOpen(false);
                        }}
                        onTriggerClick={(openState) => {
                            setInlineDialogOpen(openState);
                        }}
                        triggerButtonSlot={
                            <button
                                className="cmds-action-bar__button cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                                onClick={() => {
                                    console.log('Tag button clicked');
                                }}
                            >
                                <TagIcon size="base" />
                                <span>Tag</span>
                            </button>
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
                    />
                ]}
            />
        </React.Fragment>
    );
};

export {ActionBarPreview};

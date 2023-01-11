import React, {useState} from 'react';
import {ActionBar, ActionBarButton} from '@cmds/action-bar';
import {Checkbox} from '@cmds/checkbox';
import {CopyIcon, DeleteIcon, TagIcon} from '@cmds/icon';
import {Dialog} from '@cmds/dialog';
import {Button} from '@cmds/button';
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
                                id="preview-select-all"
                                appearance="link"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}>
                                Select all
                            </Button>
                        </div>
                    </React.Fragment>
                }
                actionSlot={[
                    <ActionBarButton
                        id="preview-copy"
                        icon={<CopyIcon size="base" />}
                        text="Copy"
                        onClick={() => {
                            console.log('Copy button clicked');
                        }}
                    />,
                    <React.Fragment>
                        <ActionBarButton
                            id="preview-delete"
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
                                headingSlot={
                                    <h1 className="cmds-font-size--large">Delete ‘dancing with a ghost (copy 6)’?</h1>
                                }
                                contentSlot={
                                    <Spacing inside="medium" between="medium">
                                        <div>
                                            You can restore this campaign from the <strong>Deleted</strong> view for 30
                                            days after deletion.
                                        </div>
                                    </Spacing>
                                }
                                actionSlot={[
                                    {
                                        appearance: 'flat-primary',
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
                        buttonSlot={
                            <ActionBarButton
                                id="preview-tag"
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
                                    label="🛍 Shopping"
                                />
                                <Checkbox
                                    id="newsletters"
                                    name="tag-name"
                                    onChange={() => {
                                        console.log('Option clicked');
                                    }}
                                    label="🗞 Newsletters"
                                />
                                <Checkbox
                                    id="cooking"
                                    name="tag-name"
                                    onChange={() => {
                                        console.log('Option clicked');
                                    }}
                                    label="🥘 Cooking"
                                />
                            </Spacing>
                        }
                        offset={inlineDialogOffset}
                        isDialogControlledOpen={isInlineDialogOpen}
                        id="dialog-examplepreview"
                    />,
                ]}
            />
        </React.Fragment>
    );
};

export {ActionBarPreview};

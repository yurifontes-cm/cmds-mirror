import React, {useEffect, useState} from 'react';
import {Button} from '@cmds/button';
import {Dialog} from '@cmds/dialog';
import {Spacing} from '@cmds/spacing';
import {Checkbox} from '@cmds/checkbox';

const DialogPreview = () => {
    return (
        <div
            className="cmds-dialog__inner-wrapper"
            style={{margin: '0 auto', width: 'min(100%, 666px)', position: 'static'}}>
            <div className="cmds-dialog__inner">
                <div className="cmds-dialog__header" style={{paddingBottom: `24px`}}>
                    <h2 className="cmds-typography-subtitle">Delete this list?</h2>
                </div>
                <div className="cmds-dialog__content" style={{borderTop: `1px solid var(--cmds-g-color-border-primary)`}}>
                    <Spacing inside="base" between="medium">
                        <div>
                            You are about to delete <strong>1a COVID-19 New South Wales</strong> and all of its
                            subscribers. This will not affect the same subscribers in any other lists, even if they use
                            the same email. This action cannot be undone.
                        </div>
                        <Checkbox
                            label="Yes, delete 1a COVID-19 New South Wales and 13 subscribers"
                            id="preview-dialog-delete"
                            name="example-dialog-delete"
                            onChange={() => {
                                console.log('Choice clicked');
                            }}
                        />
                    </Spacing>
                </div>
                <div style={{borderTop: `1px solid var(--cmds-g-color-border-primary)`, padding: `16px 24px`}}>
                    <span className="cmds-dialog__action">
                        <Button appearance="flat-primary" id="example-dialog-action-1" onClick={() => {}}>
                            Delete list
                        </Button>
                    </span>
                    <span className="cmds-dialog__action">
                        <Button appearance="link-secondary" id="example-dialog-action-2" onClick={() => {}}>
                            No, cancel
                        </Button>
                    </span>
                </div>
            </div>
        </div>
    );
};

export {DialogPreview};

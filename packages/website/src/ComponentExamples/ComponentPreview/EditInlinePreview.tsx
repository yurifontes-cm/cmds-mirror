import React, {Component} from 'react';
import {Input} from '@cmds/input';
import {EditInline} from '@cmds/edit-inline';

const EditInlinePreview = () => (
    <React.Fragment>
        <EditInline
            editButtonText="Rename"
            id="default"
            isEditable={true}
            onCancelEditable={() => {}}
            onChange={() => {}}
            onEnterEditable={() => {}}
            value={'My campaign name'}
        />
    </React.Fragment>
);

export {EditInlinePreview};

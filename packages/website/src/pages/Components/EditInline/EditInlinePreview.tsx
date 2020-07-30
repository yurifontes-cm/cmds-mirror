import React, {useEffect, useState} from 'react';
import {EditInline} from '@cmds/edit-inline';

const EditInlinePreview = () => (
    <React.Fragment>
        <EditInline
            editButtonText="Rename"
            id="default"
            label="editable text"
            onChange={() => {}}
            value={'My first campaign'}
        />
    </React.Fragment>
);

export {EditInlinePreview};

import React from 'react';
import {EditInline} from '../src/EditInline';

const DefaultEditInline = () => (
    <div>
        <EditInline editableText="My new Segment"
            editableTextTitle="Edit"
            onSave={() => {}}
            showSaveButton={true}
            textValue="Save"
        />
    </div>
);

export {DefaultEditInline};

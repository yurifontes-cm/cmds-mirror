import React, {useEffect, useState} from 'react';
import {FileInput} from '@cmds/file-input';

export const FileInputPreview = () => (
    <React.Fragment>
        <FileInput
            label="Zip file with images"
            description="The maximum file size is 20MB."
            id="website-preview"
            onChange={() => {}}
            placeholder="Select file or drop it here"
        />
    </React.Fragment>
);


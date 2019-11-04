import React, {Component} from 'react';
import {Textarea} from '@cmds/textarea';

const TextareaPreview = () => (
    <React.Fragment>
        <Textarea
            id="textarea-default"
            label="Describe your ideal component"
        />
    </React.Fragment>
);

export {TextareaPreview};

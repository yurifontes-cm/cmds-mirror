import React, {Component} from 'react';
import {Input} from '@cmds/input';

const InputPreview = () => (
    <React.Fragment>
        <Input
            id="name"
            label="Your name"
            placeholder="Jack Skellington"
        />
    </React.Fragment>
);

export {InputPreview};

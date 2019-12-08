import React, {Component} from 'react';
import {Toggle} from '@cmds/toggle';

const TogglePreview = () => (
    <React.Fragment>
        <Toggle
            hideLabel={true}
            id="toggle"
            label="Working toggle"
            onChange={() => {
                console.log('You clicked the Toggle!');
            }}
        />
    </React.Fragment>
);

export {TogglePreview};

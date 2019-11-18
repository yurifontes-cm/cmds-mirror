import React, {Component} from 'react';
import {NumberedSteps} from '../src/NumberedSteps';

const MyWorkingComponent = () => (
    <div style={{border: '1px solid red'}}>
        <NumberedSteps step={1} status="completed" title="Your domain">
            This definitely works
        </NumberedSteps>
        <NumberedSteps step={2} status="active" title="DNS settings">
            This definitely works
        </NumberedSteps>
        <NumberedSteps step={3} title="Confirmation" />
    </div>
);

const examples = [
    {
        name: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};

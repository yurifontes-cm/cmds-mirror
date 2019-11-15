import React, {Component} from 'react';
import {NumberedSteps} from '../src/NumberedSteps';

const MyWorkingComponent = () => (
    <NumberedSteps step={1} status="completed" title="Your domain">
        This definitely works
    </NumberedSteps>
);

const examples = [
    {
        name: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};

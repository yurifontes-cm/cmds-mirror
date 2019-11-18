import React, {Component} from 'react';
import {Steps} from '../src/Steps';

const MyWorkingComponent = () => (
    <div style={{border: '1px solid red'}}>
        <Steps step={1} status="completed" title="Your domain">
            This definitely works
        </Steps>
        <Steps step={2} status="active" title="DNS settings">
            This definitely works
        </Steps>
        <Steps step={3} title="Confirmation" />
    </div>
);

const examples = [
    {
        name: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};

import React, { Component } from 'react';
import {CloseButton} from '../src/CloseButton';

const DefaultExample = () => <div className="c-border-example">
    <CloseButton spacing="even" size="small" onClick={() => {
        console.log('clicked!');
    }} />
</div>;

const LargeSize = () => <div className="c-border-example">
    <CloseButton spacing="even" size="large" onClick={() => {
        console.log('clicked!');
    }} />
</div>

const SpacingWide = () => <div className="c-border-example">
    <CloseButton spacing="wide" size="large" onClick={() => {
        console.log('clicked!');
    }} />
</div>

const examples = [
    {
        name: 'Basic',
        component: DefaultExample
    },
    {
        name: 'Larger size',
        component: LargeSize
    },
    {
        name: 'Wide appearance',
        component: SpacingWide
    }
];

export {examples};

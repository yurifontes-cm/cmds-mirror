import React, {Component} from 'react';
import {Spinner} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => <Spinner />
    },
    {
        name: 'Small',
        component: () => <Spinner size="small" />
    },
    {
        name: 'Large',
        component: () => <Spinner size="large" />
    },
    {
        name: 'Aligned center',
        component: () => <Spinner align="center" size="large" />
    },
    {
        name: 'Full screen',
        component: () => (
            <div style={{border: '1px solid red', height: '500px', position: 'relative', width: '500px'}}>
                <Spinner size="full" />
            </div>
        )
    }
];

export {examples};

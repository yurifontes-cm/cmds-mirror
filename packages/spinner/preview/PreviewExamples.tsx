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
    }
];

export {examples};

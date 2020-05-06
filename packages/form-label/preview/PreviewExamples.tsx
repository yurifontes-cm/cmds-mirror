import React, {Component} from 'react';
import {FormLabel} from '../src';

const examples = [
    {
        name: 'Single',
        category: 'Default',
        component: () => (
            <FormLabel htmlFor="single-id" type="single">
                This is label.
            </FormLabel>
        ),
    },
    {
        name: 'Multi',
        category: 'Default',
        component: () => <FormLabel type="multi">This is legend.</FormLabel>,
    },
];

export {examples};

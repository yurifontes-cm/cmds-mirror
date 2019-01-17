import React, {Component} from 'react';
import {Divider} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => (
            <div>
                <Divider />
                <Divider />
                <Divider />
            </div>
        )
    },
    {
        name: 'Spacing small',
        component: () => (
            <div>
                <Divider spacing="small" />
                <Divider spacing="small" />
                <Divider spacing="small" />
            </div>
        )
    },
    {
        name: 'Spacing base',
        component: () => (
            <div>
                <Divider spacing="base" />
                <Divider spacing="base" />
                <Divider spacing="base" />
            </div>
        )
    },
    {
        name: 'Spacing large',
        component: () => (
            <div>
                <Divider spacing="large" />
                <Divider spacing="large" />
                <Divider spacing="large" />
            </div>
        )
    },
    {
        name: 'Spacing x-large',
        component: () => (
            <div>
                <Divider spacing="x-large" />
                <Divider spacing="x-large" />
                <Divider spacing="x-large" />
            </div>
        )
    }
];

export {examples};

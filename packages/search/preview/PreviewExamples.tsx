import React, {Component} from 'react';
import {Search} from '../src';
import {Button} from '@cmds/button';

const Restrict = ({children}) => (
    <div style={{maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', padding: '2rem'}}>{children}</div>
);

const examples = [
    {
        name: 'Default',
        component: () => (
            <Restrict>
                <Search id="one" label="Standard input" />
            </Restrict>
        )
    },
    {
        name: 'Placeholder',
        component: () => (
            <Restrict>
                <Search id="two" label="Standard with placeholder" placeholder="wat" />
            </Restrict>
        )
    },
    {
        name: 'Description',
        component: () => (
            <Restrict>
                <Search id="three" description="Write in the input" label="Standard with description" />
            </Restrict>
        )
    },
    {
        name: 'Error',
        component: () => (
            <Restrict>
                <Search id="four" errorMessage="Uh oh! Spaghettio" isInvalid={true} label="Standard with error" />
            </Restrict>
        )
    },
    {
        name: 'Disabled',
        component: () => (
            <Restrict>
                <Search id="five" disabled={true} label="Disabled" />
            </Restrict>
        )
    },
    {
        name: 'With button',
        component: () => (
            <Restrict>
                <div className="cmds-grid cmds-grid--fluid">
                    <Search id="standard" label="Standard input" />
                    <Button>Search</Button>
                </div>
            </Restrict>
        )
    }
];

export {examples};

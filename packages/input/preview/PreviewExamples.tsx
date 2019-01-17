import React, {Component} from 'react';
import {Input} from '../src';
import {Button} from '@cmds/button';


const examples = [
    {
        name: 'Default',
        component: () => <Input id="standard" label="Standard input" />
    },
    {
        name: 'Focused',
        component: () => <Input id="focused" isFocused={true} label="Standard with focus" placeholder="The focus should be here" />
    },
    {
        name: 'Placeholder',
        component: () => <Input id="placheoleder" label="Standard with placeholder" placeholder="wat" />
    },
    {
        name: 'Description',
        component: () => <Input id="desc" description="Write in the input" label="Standard with description" />
    },
    {
        name: 'Error',
        component: () => <Input id="errormessage" errorMessage="Uh oh! Spaghettio" isInvalid={true} label="Standard with error" />
    },
    {
        name: 'Disabled',
        component: () => <Input id="disabled" disabled={true} label="Disabled" />
    },
    {
        name: 'Label hidden',
        component: () => <Input id="hidelabel" hideLabel={true} label="Hide me!" />
    },
    {
        name: 'Required prop and required star',
        component: () => <Input id="required" label="Hide me!" required={true} showRequiredStar={true} />
    },
    {
        name: 'Button added',
        component: () => (
            <div className="cmds-grid cmds-grid--fluid">
                <Input id="input-required" label="Your alias" required={true} showRequiredStar={true} />
                <Button>Search</Button>
            </div>
        )
    }
];

export {examples};

import React, { Component } from 'react';
import {CheckboxGroup} from '../src';
import {Checkbox} from '@cmds/checkbox';

const MyWorkingComponent = () => (
    <CheckboxGroup>
        <Checkbox id="1" label="food" defaultChecked={true} />
        <Checkbox id="2" label="drinks" defaultChecked={false} />
        <Checkbox id="3" label="dessert" defaultChecked={false} />
    </CheckboxGroup>
);

const examples = [
    {
        name: 'It might work',
        component: MyWorkingComponent
    }
];

export {examples};

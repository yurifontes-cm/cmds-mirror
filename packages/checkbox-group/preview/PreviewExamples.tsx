import React, { Component } from 'react';
import {CheckboxGroup} from '../src';
import {Checkbox} from '@cmds/checkbox';

const MyWorkingComponent = () => (
    <CheckboxGroup
        label="food selection"
        parentLabel="all the food pls"
    >
        <Checkbox id="child1" label="food" defaultChecked={false} />
        <Checkbox id="child2" label="drinks" defaultChecked={false} />
        <Checkbox id="child3" label="dessert" defaultChecked={true} />
    </CheckboxGroup>
);

const examples = [
    {
        name: 'It might work',
        component: MyWorkingComponent
    }
];

export {examples};

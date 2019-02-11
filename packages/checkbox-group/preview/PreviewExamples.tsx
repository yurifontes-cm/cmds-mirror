import React, { Component } from 'react';
import {CheckboxGroup} from '../src';
import {Checkbox} from '@cmds/checkbox';

const MyWorkingComponent = () => (
    <React.Fragment>
        <CheckboxGroup
            id="parent1"
            label="food selection"
        >
            <Checkbox id="child1" label="food" defaultChecked={true} />
            <Checkbox id="child2" label="drinks" defaultChecked={true} />
            <Checkbox id="child3" label="dessert" defaultChecked={true} />
        </CheckboxGroup>
        <CheckboxGroup
            id="parent2"
            label="food selection"
        >
            <Checkbox id="child4" label="food" defaultChecked={false} />
            <Checkbox id="child5" label="drinks" defaultChecked={false} />
            <Checkbox id="child6" label="dessert" defaultChecked={true} />
        </CheckboxGroup>
    </React.Fragment>
);

const examples = [
    {
        name: 'Default',
        component: MyWorkingComponent
    }
];

export {examples};

import React, { Component } from 'react';
import {CheckboxGroup} from '../src/CheckboxGroup';
import {Checkbox} from '../../checkbox/src/Checkbox';

const MyWorkingComponent = () => (
    <CheckboxGroup>
        <Checkbox id="cb1" label="checkbox 1" />
        <Checkbox id="cb2" label="checkbox 2" />
        <Checkbox id="cb3" label="checkbox 3" />
    </CheckboxGroup>
);

const examples = [
    {
        name: 'Default',
        component: MyWorkingComponent
    }
];

export {examples};

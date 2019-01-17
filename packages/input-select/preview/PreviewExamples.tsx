import React, {Component} from 'react';
import {Button} from '@cmds/button';
import {InputSelect} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => (
            <div style={{padding: '2rem'}}>
                <InputSelect id="wat" defaultValue="" label="Hello, is it me you're looking for?">
                    <option>minutes</option>
                    <option selected={true} value="hours">
                        hours
                    </option>
                    <option>days</option>
                    <option>months</option>
                </InputSelect>
            </div>
        )
    },
    {
        name: 'Controlled select',
        component: () => (
            <div style={{padding: '2rem'}}>
                <InputSelect id="huh" defaultValue="" label="Hello, is it me you're looking for?" selectValue="days">
                    <option value="minutes">minutes</option>
                    <option value="hours">hours</option>
                    <option value="days">days</option>
                    <option value="months">months</option>
                </InputSelect>
            </div>
        )
    },
    {
        name: 'Placeholder',
        component: () => (
            <div style={{padding: '2rem'}}>
                <InputSelect id="so" label="Hello, is it me you're looking for?" placeholderText="You should write something">
                    <option>minutes</option>
                    <option selected={true}>hours</option>
                    <option>days</option>
                    <option>months</option>
                </InputSelect>
            </div>
        )
    },
    {
        name: 'Error',
        component: () => (
            <div style={{padding: '2rem'}}>
                <InputSelect id="er" errorMessage="Uh oh! Spaghettio" isInvalid={true} label="Standard with error">
                    <option>is this</option>
                    <option>real life</option>
                    <option>is this just</option>
                    <option>fantasy</option>
                    <option>caught in a landslide</option>
                </InputSelect>
            </div>
        )
    },
    {
        name: 'Disabled',
        component: () => (
            <div style={{padding: '2rem'}}>
                <InputSelect id="yep" defaultValue="" disabled={true} label="Disabled" selectPlaceHolderText="Please...">
                    <option>is this</option>
                    <option>real life</option>
                    <option>is this just</option>
                    <option>fantasy</option>
                    <option>caught in a landslide</option>
                </InputSelect>
            </div>
        )
    },
    {
        name: 'With button',
        component: () => (
            <div style={{padding: '2rem'}}>
                <div className="cmds-grid cmds-grid--fluid">
                    <InputSelect id="ok" defaultValue="" label="With button" selectPlaceHolderText="Please...">
                        <option>is this</option>
                        <option>real life</option>
                        <option>is this just</option>
                        <option>fantasy</option>
                        <option>caught in a landslide</option>
                    </InputSelect>
                    <Button id="wat">Search</Button>
                </div>
            </div>
        )
    }
];

export {examples};

import React, {Component} from 'react';
import {Select} from '../src';
import {Button} from '@cmds/button';

const optionList = [
    {
        value: 'wat',
        selected: false
    },
    {
        value: 'hokay',
        selected: true
    },
    {
        value: 'yeeah',
        selected: false
    }
];

const examples = [
    {
        name: 'Default',
        component: () => (
            <div className="example">
                <Select label="bob" id="yep">
                    <option>wat</option>
                    <option>hokay</option>
                    <option>yeaaay</option>
                </Select>
            </div>
        )
    },
    {
        name: 'Disabled select',
        component: () => (
            <div className="example">
                <Select id="no" label="hi" disabled={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        )
    },
    {
        name: 'With button',
        component: () => (
            <div className="cmds-grid">
                <Select id="y" label="ho">
                    <option>wat</option>
                    <option>hokay</option>
                    <option>yeaaay</option>
                </Select>
                <Button>Click me</Button>
            </div>
        )
    },
    {
        name: 'Empty default',
        component: () => (
            <div className="example">
                <Select label="j" id="k" defaultValue="">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        )
    },
    {
        name: 'With default value',
        component: () => (
            <div className="example">
                <Select id="o" label="arr" defaultValue="hokay">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        )
    },
    {
        name: 'Empty placeholder',
        component: () => (
            <div className="example">
                <Select id="m" label="moo" defaultValue="" placeholderText="">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        )
    },
    {
        name: 'Placeholder custom',
        component: () => (
            <div className="example">
                <Select id="p" label="g" defaultValue="" placeholderText="Choose...">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        )
    },
    {
        name: 'Required',
        component: () => (
            <div className="example">
                <Select id="a" label="ha" showRequiredStar={true} required={true} defaultValue="">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        )
    },
    {
        name: 'Hidden label',
        component: () => (
            <div className="example">
                <Select id="b" label="b" hideLabel={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        )
    },
    {
        name: 'With description',
        component: () => (
            <div className="example">
                <Select id="c" label="c" description="help meeeee">
                    <option disabled={true}>Select...</option>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        )
    },
    {
        name: 'Validation error',
        component: () => (
            <div className="example">
                <Select id="d" label="d" errorMessage="this is really invalid" isInvalid={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        )
    },
    {
        name: 'Error placement',
        component: () => (
            <div className="example">
                <Select id="e" label="e" errorMessage="this is really invalid" isInvalid={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        )
    },
    {
        name: 'Opt group',
        component: () => (
            <div className="example">
                <Select id="f" label="f">
                    <optgroup label="Group 1">
                        <option>Option 1.1</option>
                    </optgroup>
                    <optgroup label="Group 2">
                        <option>Option 2.1</option>
                        <option>Option 2.2</option>
                    </optgroup>
                    <optgroup disabled={true} label="Group 3">
                        <option>Option 3.1</option>
                        <option>Option 3.2</option>
                        <option>Option 3.3</option>
                    </optgroup>
                </Select>
            </div>
        )
    }
];

export {examples};

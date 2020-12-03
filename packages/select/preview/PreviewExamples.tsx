import React, {Component, useState} from 'react';
import {Select} from '../src';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {ThemeSwitcher} from '@cmds/theme-switcher';

const optionList = [
    {
        value: 'wat',
        selected: false,
    },
    {
        value: 'hokay',
        selected: true,
    },
    {
        value: 'yeeah',
        selected: false,
    },
];


const controls = [
    {
        name: 'Menu options',
        id: 'menu',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Pre-selected option',
                id: 'pre-selected',
            },
            {
                name: 'Has disabled options',
                id: 'disabled-options',
            },
        ],
    },
    {
        name: 'Connect right',
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Button',
                id: 'button',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
                disableRule: (exampleState: any) => {
                    return exampleState.hasCustomPlaceholder === true;
                },
            },
            {
                name: 'Custom placeholder',
                id: 'hasCustomPlaceholder',
                enableRule: (event: any, exampleState: any) => {
                    return {hasPlaceholder: true};
                },
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        menu: 'default',
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasCustomPlaceholder: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div style={{width: '100%'}}>
            <Select
                id="example-input"
                label="What beverage would you like to order?"
                placeholderText={
                    exampleState.hasCustomPlaceholder ? 'Choose a beverage' : undefined
                }
                {...{
                    connectRight: exampleState.connectRight === 'button' && (
                        <Button id="select-connect-right">Order</Button>
                    ),
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    hasPlaceholder: exampleState.hasPlaceholder,
                    errorMessage: exampleState.isInvalid && 'Please select an option',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                }}>
                <option>Green tea</option>
                <option>Filter coffee</option>
                <option>Full cream milk</option>
                <option>Chocolate milk</option>
                <option>Berry fruit juice</option>
                <option>Vegetable juice</option>
                <option selected={exampleState.menu === 'pre-selected' && true}>
                    Vegan protein shake
                </option>
                <option disabled={exampleState.menu === 'disabled-options' && true}>
                    Coca Cola
                </option>
                <option disabled={exampleState.menu === 'disabled-options' && true}>
                    Coke No Sugar
                </option>
                <option disabled={exampleState.menu === 'disabled-options' && true}>Sprite</option>
                <option>Tap water</option>
                <option>Sparkling water</option>
            </Select>
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Envelope bridge',
        category: 'Themed',
        component: () => {
            return (
            <ThemeSwitcher theme="envelope-bridge">
                <div className="example">
                    <Select label="Choose an option" id="yep">
                        <option>wat</option>
                        <option>hokay</option>
                        <option>yeaaay</option>
                    </Select>
                </div>
            </ThemeSwitcher>)
        },
    },
    {
        name: 'Default',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select label="bob" id="yep">
                    <option>wat</option>
                    <option>hokay</option>
                    <option>yeaaay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Disabled select',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="no" label="hi" disabled={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Empty default',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select label="j" id="k" defaultValue="">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        ),
    },
    {
        name: 'With default value',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="o" label="arr" defaultValue="hokay">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        ),
    },
    {
        name: 'Empty placeholder',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="m" label="moo" defaultValue="" placeholderText="">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        ),
    },
    {
        name: 'Placeholder custom',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="p" label="g" defaultValue="" placeholderText="Choose...">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        ),
    },
    {
        name: 'Required',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="a" label="ha" required={true} defaultValue="">
                    {optionList.map(v => {
                        return <option>{v.value}</option>;
                    })}
                </Select>
            </div>
        ),
    },
    {
        name: 'Hidden label',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="b" label="b" hideLabel={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'With description',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="c" label="c" description="help meeeee">
                    <option disabled={true}>Select...</option>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Validation error',
        category: 'Default',
        component: () => (
            <div className="example">
                <Select id="d" label="d" errorMessage="this is really invalid" isInvalid={true}>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Opt group',
        category: 'Default',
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
        ),
    },
    {
        name: 'Default',
        category: 'connectRight',
        component: () => (
            <Select
                id="abc"
                label="coffee!!!"
                connectRight={
                    <Button>Click me</Button>
                }
            >
                <option>wat</option>
                <option>hokay</option>
                <option>yeaaay</option>
            </Select>
        ),
    },
    {
        name: 'With description and button',
        category: 'connectRight',
        component: () => (
            <div className="example">
                <Select
                    id="c"
                    label="beatles"
                    description="help meeeee I need somebody help not just anybody help I need someone heeeeeelp when I was younger so much younger than toDAAAAY"
                    connectRight={
                        <Button>help!</Button>
                    }
                >
                    <option disabled={true}>Select...</option>
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Validation error',
        category: 'connectRight',
        component: () => (
            <div className="example">
                <Select
                    id="d"
                    label="d"
                    errorMessage="this is really invalid this is really invalid this is really invalid this is really invalid"
                    isInvalid={true}
                    connectRight={
                        <Button>help!</Button>
                    }
                >
                    <option selected={true}>wat</option>
                    <option>hokay</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Select and Select',
        category: 'connectRight',
        component: () => (
            <div className="example">
                <Select
                    id="uidesign"
                    label="Name"
                    connectRight={
                        <Select
                            defaultValue=""
                            hideLabel={true}
                            id="name-suffix"
                            placeholderText="Choose name suffix..."
                        >
                            <option>esq.</option>
                            <option>B.A.</option>
                            <option>B.A., Hons.</option>
                            <option>M.A.</option>
                            <option>M.Sc.</option>
                            <option>M.Eng</option>
                            <option>M.D.</option>
                            <option>Ph.D.</option>
                            <option>D.Phil.</option>
                        </Select>
                    }
                >
                    <option selected={true}>Chris Wright</option>
                    <option>Ryan Yu</option>
                    <option>Georgie Cooke</option>
                    <option>Elle Hennessy</option>
                    <option>Daniel Salom</option>
                    <option>Krystalyn De Mesa</option>
                    <option>Gemma Wong</option>
                </Select>
            </div>
        ),
    },
    {
        name: 'Controlled',
        category: 'Default',
        component: () => {
            const [selectedValue, setSelectedValue] = useState('1');

            console.log('selected value: ', selectedValue);

            return (
                <Select
                    id="abc"
                    label="coffee!!!"
                    onChange={(event) => {
                        const {currentTarget} = event;
                        const {value} = currentTarget;


                        setSelectedValue(value);
                    }}
                    value={selectedValue}
                >
                    <option value="1">wat</option>
                    <option value="2">hokay</option>
                    <option value="3">yeaaay</option>
                </Select>
            )
        },

    },
];

export {examples};

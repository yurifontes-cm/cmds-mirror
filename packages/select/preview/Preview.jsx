import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cm-utils/polyfills';

import { Select } from '../src/index.js';
import { Button } from '@cmds/button';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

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
        <Select>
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
        <Select disabled={true}>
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
        <Select>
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
        <Select defaultValue="">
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
        <Select defaultValue="hokay">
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
                <Select value=""
placeholderText="">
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
                <Select value=""
placeholderText="Choose...">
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
                <Select showRequiredStar={true}
required={true}
defaultValue="">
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
                <Select hideLabel={true}>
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
                <Select description="help meeeee">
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
                <Select errorMessage="this is really invalid"
isInvalid={true}>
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
                <Select errorMessage="this is really invalid"
errorPlacement="absolute"
isInvalid={true}>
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
                <Select>
                    <optgroup label="Group 1">
                        <option>Option 1.1</option>
                    </optgroup>
                    <optgroup label="Group 2">
                        <option>Option 2.1</option>
                        <option>Option 2.2</option>
                    </optgroup>
                    <optgroup disabled={true}
label="Group 3">
                        <option>Option 3.1</option>
                        <option>Option 3.2</option>
                        <option>Option 3.3</option>
                    </optgroup>
                </Select>
            </div>
        )
    }
];

export { Preview };

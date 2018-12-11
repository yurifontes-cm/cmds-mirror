import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

import {Select} from '../src/index.js';
import {Button} from '../../button/src/index.js';

storiesOf('Select', module).add('Basic', () => (
    <div className="example">
        <Select>
            <option>wat</option>
            <option>hokay</option>
            <option>yeaaay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('with a disabled option', () => (
    <div className="example">
        <Select>
            <option>wat</option>
            <option>hokay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('disabled select box', () => (
    <div className="example">
        <Select disabled={true}>
            <option selected={true}>wat</option>
            <option>hokay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('with button', () => (
    <div className="cmds-grid">
        <Select>
            <option>wat</option>
            <option>hokay</option>
            <option>yeaaay</option>
        </Select>
        <Button>Click me</Button>
    </div>
));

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

storiesOf('Select', module).add('with an empty defaultValue', () => (
    <div className="example">
        <Select defaultValue="">
            {optionList.map(v => {
                return <option>{v.value}</option>;
            })}
        </Select>
    </div>
));

storiesOf('Select', module).add('with a defaultValue of hokay', () => (
    <div className="example">
        <Select defaultValue="hokay">
            {optionList.map(v => {
                return <option>{v.value}</option>;
            })}
        </Select>
    </div>
));

storiesOf('Select', module).add('with an empty placeholder (ooh wow)', () => (
    <div className="example">
        <Select value="" placeholderText="">
            {optionList.map(v => {
                return <option>{v.value}</option>;
            })}
        </Select>
    </div>
));

storiesOf('Select', module).add('with a Choose... placeholder', () => (
    <div className="example">
        <Select value="" placeholderText="Choose...">
            {optionList.map(v => {
                return <option>{v.value}</option>;
            })}
        </Select>
    </div>
));

storiesOf('Select', module).add('required', () => (
    <div className="example">
        <Select showRequiredStar={true} required={true} defaultValue="">
            {optionList.map(v => {
                return <option>{v.value}</option>;
            })}
        </Select>
    </div>
));

storiesOf('Select', module).add('with a hidden label', () => (
    <div className="example">
        <Select hideLabel={true}>
            <option selected={true}>wat</option>
            <option>hokay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('with a description', () => (
    <div className="example">
        <Select description="help meeeee">
            <option disabled={true}>Select...</option>
            <option selected={true}>wat</option>
            <option>hokay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('with a validation error', () => (
    <div className="example">
        <Select errorMessage="this is really invalid"
            isInvalid={true}
        >
            <option selected={true}>wat</option>
            <option>hokay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('with errorplacement absolute', () => (
    <div className="example">
        <Select errorMessage="this is really invalid"
            errorPlacement="absolute"
            isInvalid={true}
        >
            <option selected={true}>wat</option>
            <option>hokay</option>
        </Select>
    </div>
));

storiesOf('Select', module).add('with optGroup', () => (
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
                label="Group 3"
            >
                <option>Option 3.1</option>
                <option>Option 3.2</option>
                <option>Option 3.3</option>
            </optgroup>
        </Select>
    </div>
));

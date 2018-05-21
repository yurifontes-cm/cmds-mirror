import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {InputSelect} from '../src/index.js';
import {Button} from '../../button/src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('InputSelect', module).add('default', () => (
    <div style={{padding: '2rem'}}>
        <InputSelect defaultValue="" label="Hello, is it me you're looking for?">
            <option>minutes</option>
            <option value="hours" selected={true}>hours</option>
            <option>days</option>
            <option>months</option>
        </InputSelect>
    </div>
));

storiesOf('InputSelect', module).add('placeholder', () => (
    <div style={{padding: '2rem'}}>
        <InputSelect label="Hello, is it me you're looking for?"
            placeholderText="You should write something"
        >
            <option>minutes</option>
            <option selected={true}>hours</option>
            <option>days</option>
            <option>months</option>
        </InputSelect>
    </div>
));

storiesOf('InputSelect', module).add('Error', () => (
    <div style={{padding: '2rem'}}>
        <InputSelect errorMessage="Uh oh! Spaghettio"
            isInvalid={true}
            label="Standard with error"
        >
            <option>is this</option>
            <option>real life</option>
            <option>is this just</option>
            <option>fantasy</option>
            <option>caught in a landslide</option>
        </InputSelect>
    </div>
));

storiesOf('InputSelect', module).add('Disabled', () => (
    <div style={{padding: '2rem'}}>
        <InputSelect disabled={true}
            label="Disabled"
            selectPlaceHolderText="Please..."
            defaultValue=""
        >
            <option>is this</option>
            <option>real life</option>
            <option>is this just</option>
            <option>fantasy</option>
            <option>caught in a landslide</option>
        </InputSelect>
    </div>
));

storiesOf('InputSelect', module).add('With button', () => (
    <div style={{padding: '2rem'}}>
        <div className="cmds-grid cmds-grid--fluid">
            <InputSelect
                label="With button"
                selectPlaceHolderText="Please..."
                defaultValue=""
            >
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
            <Button>Search</Button>
        </div>
    </div>
));

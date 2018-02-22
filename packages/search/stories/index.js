import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Search} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Search', module).add('Standard', () => <Search label="Standard input" />);

storiesOf('Search', module).add('Placeholder', () => (
    <Search label="Standard with placeholder"
        placeholder="wat"
    />));

storiesOf('Search', module).add('Description', () => (
    <Search description="Write in the input"
        label="Standard with description"
    />));

storiesOf('Search', module).add('Error', () => (
    <Search errorMessage="Uh oh! Spaghettio"
        isInvalid={true}
        label="Standard with error"
    />));

storiesOf('Search', module).add('Disabled', () => (
    <Search disabled={true}
        label="Disabled"
    />));
storiesOf('Search', module).add('Label hidden', () => (
    <Search hideLabel={true}
        label="Hide me!"
    />));

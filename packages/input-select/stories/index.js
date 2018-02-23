import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {InputSelect} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('InputSelect', module).add('default', () => (
    <div style={{padding: '2rem'}}>
    <InputSelect label="Hello, is it me you're looking for?">
        <option>minutes</option>
        <option selected={true}>hours</option>
        <option>days</option>
        <option>months</option>
    </InputSelect>
    </div>
));

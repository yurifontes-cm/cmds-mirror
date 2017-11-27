import React from 'react';

import {storiesOf} from '@storybook/react';

import {Checkbox} from '../src/index.js';

import './stories.scss';

storiesOf('Checkbox', module)
    .add('default', () => (
        <Checkbox
            id="book-copy"
            label="Please send me a copy of the book"
        />
    ))
    .add('disabled', () => (
        <Checkbox
            disabled={true}
            id="disabled"
            label="Disabled checkbox"
        />
    ))
    .add('pre-checked', () => (
        <Checkbox
            checked={true}
            id="checked"
            label="Pre-checked checkbox"
        />
    ))
    .add('pre-checked and disabled', () => (
        <Checkbox
            checked={true}
            disabled={true}
            id="checked"
            label="Bring me tacos"
        />
    ));

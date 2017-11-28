import React from 'react';

import {storiesOf} from '@storybook/react';

import './stories.scss';
import {Heading} from '../src/index.js';

storiesOf('Heading', module)
    .add('default', () => (
        <Heading>Getting The Team Back Together</Heading>
    ))
    .add('heading with rank 4', () => (
        <Heading rank="4">Dancin’ & Romancin’</Heading>
    ))
    .add('with supplementary text', () => (
        <Heading supplementaryText="Jeremy Neale">Let Me Go Out In Style</Heading>
    ))
    .add('with type title', () => (
        <Heading
            supplementaryText="Jeremy Neale"
            type="title"
        >In Stranger Times</Heading>
    ))
;


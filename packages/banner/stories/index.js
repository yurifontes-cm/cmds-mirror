import React from 'react';

import {storiesOf} from '@storybook/react';

import {Banner} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Banner', module)
    .add('default (unstyled)', () => (
        <Banner>
            Good morning.
        </Banner>
    ))
    .add('info', () => (
        <Banner appearance="info">
            Make sure you purchase a ticket for the lottery.
        </Banner>
    ))
    .add('success', () => (
        <Banner appearance="success">
            Congratulations. You have won.
        </Banner>
    ))
    .add('error', () => (
        <Banner appearance="error">
            Oh no, something has gone wrong.
        </Banner>
    ));

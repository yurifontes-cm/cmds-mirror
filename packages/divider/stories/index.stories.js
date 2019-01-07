import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import { Divider } from '../src/index.js';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Divider', module).add('default (2x large)', () => (
    <div>
        <Divider />
        <Divider />
        <Divider />
    </div>
));

storiesOf('Divider', module).add('spacing small', () => (
    <div>
        <Divider spacing="small" />
        <Divider spacing="small" />
        <Divider spacing="small" />
    </div>
));

storiesOf('Divider', module).add('spacing base', () => (
    <div>
        <Divider spacing="base" />
        <Divider spacing="base" />
        <Divider spacing="base" />
    </div>
));

storiesOf('Divider', module).add('spacing large', () => (
    <div>
        <Divider spacing="large" />
        <Divider spacing="large" />
        <Divider spacing="large" />
    </div>
));

storiesOf('Divider', module).add('spacing x-large', () => (
    <div>
        <Divider spacing="x-large" />
        <Divider spacing="x-large" />
        <Divider spacing="x-large" />
    </div>
));

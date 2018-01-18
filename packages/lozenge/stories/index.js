import React from 'react';

import {storiesOf} from '@storybook/react';

import {Lozenge} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Lozenge', module)
    .add('default', () => (
        <Lozenge>Default lozenge appearance</Lozenge>
    ))
    .add('Lozenge next to text', () => (
        <div>
            Authenticate your sending domain <Lozenge>Developer setting</Lozenge>
        </div>
    ))
    .add('Lozenge next to heading', () => (
        <h1 className="cmds-heading-headline--large">
            Authenticate your sending domain <Lozenge>Developer setting</Lozenge>
        </h1>
    ));

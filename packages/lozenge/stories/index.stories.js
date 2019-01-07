import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import '../../css-global/src/index.scss';

import { Lozenge } from '../src/index.js';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Lozenge', module)
    .add('default', () => <Lozenge>Default lozenge appearance</Lozenge>)
    .add('Lozenge next to text', () => (
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
            <div className="cmds-grid__item">Authenticate your sending domain</div>
            <div className="cmds-grid__item">
                <Lozenge>Developer setting</Lozenge>
            </div>
        </div>
    ))
    .add('Lozenge next to heading', () => (
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--v-center">
            <div className="cmds-grid__item">
                <h1 className="cmds-heading-headline--large">Authenticate your sending domain</h1>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Developer setting</Lozenge>
            </div>
        </div>
    ))
    .add('Lozenges in a row', () => (
        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large">
            <div className="cmds-grid__item">
                <Lozenge>Developer setting</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Campaign Monitor</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Email is not dead</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Eat your greens</Lozenge>
            </div>
            <div className="cmds-grid__item">
                <Lozenge>Australia Day</Lozenge>
            </div>
        </div>
    ));

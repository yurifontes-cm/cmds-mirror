import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Breadcrumbs } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Breadcrumbs', module)
    .add('default', () => (
        <Breadcrumbs data={
            [
                {
                    displayValue: 'Hello world',
                    id: 'a',
                    url: 'https://cmds.campmon.com/'
                },
                {
                    displayValue: 'Good morning',
                    id: 'b',
                    url: 'https://cmds.campmon.com/'
                },
                {
                    displayValue: 'Buona notte',
                    id: 'c',
                    url: 'https://cmds.campmon.com/'
                }
            ]
        }></Breadcrumbs>
    ));

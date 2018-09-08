import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { ChartLegend } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('ChartLegend', module)
    .add('default', () => (
        <ChartLegend data={
            [
                {
                    displayValue: 'Item 1',
                    id: 'a',
                    shade: '100'
                },
                {
                    displayValue: 'Item 2',
                    id: 'b',
                    shade: '300'
                },
                {
                    displayValue: 'Item 3',
                    id: 'c',
                    shade: '500'
                },
                {
                    displayValue: 'Item 4',
                    id: 'd',
                    shade: '700'
                },
                {
                    displayValue: 'Item 5',
                    id: 'e',
                    shade: '900'
                }
            ]
        }></ChartLegend>
    ))
    .add('stacked', () => (
        <ChartLegend
            data={
                [
                    {
                        displayValue: 'Item 1',
                        id: 'a',
                        shade: '100'
                    },
                    {
                        displayValue: 'Item 2',
                        id: 'b',
                        shade: '300'
                    },
                    {
                        displayValue: 'Item 3',
                        id: 'c',
                        shade: '500'
                    },
                    {
                        displayValue: 'Item 4',
                        id: 'd',
                        shade: '700'
                    },
                    {
                        displayValue: 'Item 5',
                        id: 'e',
                        shade: '900'
                    }
                ]
            }
            isStacked={true}
        ></ChartLegend>
    ));

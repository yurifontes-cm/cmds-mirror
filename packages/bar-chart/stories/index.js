import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { BarChart } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('BarChart', module)
    .add('default', () => (
        <BarChart data={
            [
                {
                    id: 'a',
                    maxValue: 100,
                    value: 90,
                },
                {
                    id: 'b',
                    maxValue: 1000,
                    value: 800,
                },
                {
                    id: 'c',
                    maxValue: 100,
                    value: 5,
                },
                {
                    id: 'd',
                    maxValue: 100,
                    value: 23,
                },
            ]
        }></BarChart>
    ))
    .add('5 items', () => (
        <BarChart data={
            [
                {
                    id: 'a',
                    maxValue: 100,
                    value: 90,
                },
                {
                    id: 'b',
                    maxValue: 1000,
                    value: 800,
                },
                {
                    id: 'c',
                    maxValue: 100,
                    value: 5,
                },
                {
                    id: 'd',
                    maxValue: 100,
                    value: 23,
                },
                {
                    id: 'e',
                    maxValue: 100,
                    value: 87,
                },
                {
                    id: 'f',
                    maxValue: 100,
                    value: 44,
                },
            ]
        }></BarChart>
    ))
    .add('6 items', () => (
        <BarChart data={
            [
                {
                    id: 'a',
                    maxValue: 1000,
                    value: 960,
                },
                {
                    id: 'b',
                    maxValue: 1000,
                    value: 800,
                },
                {
                    id: 'c',
                    maxValue: 100,
                    value: 50,
                },
                {
                    id: 'd',
                    maxValue: 100,
                    value: 63,
                },
                {
                    id: 'e',
                    maxValue: 100,
                    value: 87,
                },
                {
                    id: 'f',
                    maxValue: 100,
                    value: 24,
                },
                {
                    id: 'g',
                    maxValue: 1000,
                    value: 700,
                },
            ]
        }></BarChart>
    ))
    .add('10 items', () => (
        <BarChart data={
            [
                {
                    id: 'a',
                    maxValue: 1000,
                    value: 960,
                },
                {
                    id: 'b',
                    maxValue: 1000,
                    value: 800,
                },
                {
                    id: 'c',
                    maxValue: 100,
                    value: 50,
                },
                {
                    id: 'd',
                    maxValue: 100,
                    value: 63,
                },
                {
                    id: 'e',
                    maxValue: 100,
                    value: 87,
                },
                {
                    id: 'f',
                    maxValue: 100,
                    value: 24,
                },
                {
                    id: 'g',
                    maxValue: 1000,
                    value: 550,
                },
                {
                    id: 'h',
                    maxValue: 100,
                    value: 78,
                },
                {
                    id: 'i',
                    maxValue: 1000,
                    value: 887,
                },
                {
                    id: 'j',
                    maxValue: 100,
                    value: 78,
                },
                {
                    id: 'k',
                    maxValue: 100,
                    value: 14,
                },
            ]
        }></BarChart>
    ));

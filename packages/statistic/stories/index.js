import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Statistic } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss'
import '../../../storybook/common.scss';

storiesOf('Statistic', module)
    .add('default', () => (
        <Statistic
            label="Type of statistic"
        />
    ))
    .add('empty state', () => (
        <Statistic
            label="Emails sent"
            isEmpty={true}
        />
    ))
    .add('whole number empty state', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={false}
        />
    ))
    .add('percentage value', () => (
        <Statistic
            label="Delivery rate"
            value={34.312}
        />
    ))
    .add('whole number value', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={false}
            value={354855.9999}
        />
    ))
    .add('supplementary label empty state', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            supplementaryLabel="emails"
        />
    ))
    .add('supplementary label', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            supplementaryLabel="emails"
            supplementaryValue={489}
            value={22}
        />
    ))
    .add('label description', () => (
        <div
            style={
                {
                    margin: '15rem',
                }
            }
        >
            <Statistic
                label="Emails sent"
                labelDescription="ok cool"
                isValuePercentage={true}
                supplementaryLabel="emails"
                supplementaryValue={489}
                value={22}
            />
        </div>
    ))
    .add('with status badge (positive reduction)', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            statusBadgeResult="reduction"
            statusBadgeStatus="positive"
            statusBadgeValue={8.49}
            value={13.66}
        />
    ))
    .add('with status badge (positive growth)', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            statusBadgeResult="growth"
            statusBadgeStatus="positive"
            statusBadgeValue={2.76}
            value={98.567}
        />
    ))
    .add('with status badge (negative reduction)', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            statusBadgeResult="reduction"
            statusBadgeStatus="negative"
            statusBadgeValue={1}
            value={67}
        />
    ))
    .add('with status badge (negative growth)', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            statusBadgeResult="reduction"
            statusBadgeStatus="positive"
            statusBadgeValue={4}
            value={21}
        />
    ))
    .add('with status badge (neutral)', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            statusBadgeStatus="neutral"
            statusBadgeValue={0}
            value={89.23}
        />
    ))
    .add('with status badge (empty)', () => (
        <Statistic
            label="Emails sent"
            isValuePercentage={true}
            statusBadgeStatus="neutral"
        />
    ));

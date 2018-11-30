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
            id="type"
            label="Type of statistic"
        />
    ))
    .add('empty state', () => (
        <Statistic
            id="empty-state"
            isEmpty={true}
            label="Emails sent"
        />
    ))
    .add('whole number empty value', () => (
        <Statistic
            id="empty-value"
            isValuePercentage={false}
            label="Emails sent"
        />
    ))
    .add('percentage value', () => (
        <Statistic
            id="percentage-value"
            label="Delivery rate"
            value={34.312}
        />
    ))
    .add('whole number value', () => (
        <Statistic
            id="whole-number-value"
            isValuePercentage={false}
            label="Emails sent"
            value={354855.9999}
        />
    ))
    .add('supplementary label empty value', () => (
        <Statistic
            id="supp-label-empty-value"
            isValuePercentage={true}
            label="Emails sent"
            supplementaryLabel="emails"
        />
    ))
    .add('supplementary label', () => (
        <Statistic
            id="supp-label"
            isValuePercentage={true}
            label="Emails sent"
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
                id="label-desc"
                isValuePercentage={true}
                label="Emails sent"
                labelDescription="ok cool"
                supplementaryLabel="emails"
                supplementaryValue={489}
                value={22}
            />
        </div>
    ))
    .add('with status badge (positive reduction)', () => (
        <Statistic
            id="status-badge-positive-reduction"
            isValuePercentage={true}
            label="Emails sent"
            statusBadgeResult="reduction"
            statusBadgeStatus="positive"
            statusBadgeValue={8.49}
            value={13.66}
        />
    ))
    .add('with status badge (positive growth)', () => (
        <Statistic
            id="status-badge-positive-growth"
            isValuePercentage={true}
            label="Emails sent"
            statusBadgeResult="growth"
            statusBadgeStatus="positive"
            statusBadgeValue={2.76}
            value={98.567}
        />
    ))
    .add('with status badge (negative reduction)', () => (
        <Statistic
            id="status-badge-negative-reduction"
            isValuePercentage={true}
            label="Emails sent"
            statusBadgeResult="reduction"
            statusBadgeStatus="negative"
            statusBadgeValue={1}
            value={67}
        />
    ))
    .add('with status badge (negative growth)', () => (
        <Statistic
            id="status-badge-negative-growth"
            isValuePercentage={true}
            label="Emails sent"
            statusBadgeResult="growth"
            statusBadgeStatus="negative"
            statusBadgeValue={4}
            value={21}
        />
    ))
    .add('with status badge (neutral)', () => (
        <Statistic
            id="status-badge-neutral"
            isValuePercentage={true}
            label="Emails sent"
            statusBadgeStatus="neutral"
            statusBadgeValue={0}
            value={89.23}
        />
    ))
    .add('with status badge (empty value)', () => (
        <Statistic
            id="status-badge-empty-value"
            isValuePercentage={true}
            label="Emails sent"
            statusBadgeStatus="neutral"
        />
    ));

import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { ActivityGauge } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('ActivityGauge', module)
    .add('default (empty)', () => (
        <ActivityGauge
            heading="Heading text"
        />
    ))
    .add('positive reduction', () => (
        <ActivityGauge
            comparisonPercentage={40}
            comparisonValue={160009}
            periodOfTime="30 days"
            heading="New subscribers"
            id="default"
            statusBadgeResult="reduction"
            statusBadgeStatus="positive"
            statusBadgeValue={4.99}
            value={156608}
            valuePercentage={50}
        />
    ))
    .add('negative growth', () => (
        <ActivityGauge
            comparisonPercentage={95}
            comparisonValue={467}
            periodOfTime="120 days"
            heading="Emails opened"
            id="negative-growth"
            statusBadgeResult="growth"
            statusBadgeStatus="negative"
            statusBadgeValue={39}
            value={34567890}
            valuePercentage={99}
        />
    ))
    .add('small number', () => (
        <ActivityGauge
            comparisonPercentage={0}
            comparisonValue={0}
            periodOfTime="30 days"
            heading="New subscribers"
            id="default"
            statusBadgeResult="reduction"
            statusBadgeStatus="positive"
            statusBadgeValue={0}
            value={140086}
            valuePercentage={0.17700655912117125}
        />
    ));

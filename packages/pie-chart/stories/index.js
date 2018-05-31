import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { PieChart } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('PieChart', module)
    .add('default', () => (
        <PieChart
            comparedToValue={40}
            comparedToValueWhole={160009}
            comparingRange="30 days"
            heading="Heading text"
            id="default"
            statusBadgeResult="reduction"
            statusBadgeStatus="positive"
            statusBadgeValue={4.99}
            value={50}
            valueWhole={156608}
        />
    ))
    .add('test', () => (
        <PieChart
            comparedToValue={95}
            comparedToValueWhole={467}
            comparingRange="120 days"
            heading="Heading text"
            id="test"
            statusBadgeResult="growth"
            statusBadgeStatus="negative"
            statusBadgeValue={39}
            value={99}
            valueWhole={34567890}
        />
    ));

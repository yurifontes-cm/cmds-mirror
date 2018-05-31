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
            growthAttritionState="positive-attrition"
            growthAttritionValue={4.99}
            heading="Heading text"
            id="default"
            value={50}
            valueWhole={156608}
        />
    ))
    .add('test', () => (
        <PieChart
            comparedToValue={95}
            comparedToValueWhole={467}
            comparingRange="120 days"
            growthAttritionState="negative-growth"
            growthAttritionValue={39}
            heading="Heading text"
            id="test"
            value={99}
            valueWhole={34567890}
        />
    ));

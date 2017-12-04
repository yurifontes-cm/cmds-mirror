import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import moment from 'moment';
import {RangeDatePicker} from '../src/index.js';
import '../../../storybook/common.scss';

const startDate = moment('2017-05-01');
const endDate = moment('2017-11-01');

storiesOf('RangeDatePicker', module).add('default', () => (
    <RangeDatePicker />
));

storiesOf('RangeDatePicker', module).add('set range', () => (
    <RangeDatePicker
        displayFormat="DD MM YY"
        initialEndDate={endDate}
        initialStartDate={startDate}
        isOutsideRange={() => false}
        onClose={() => {}}
    />
));

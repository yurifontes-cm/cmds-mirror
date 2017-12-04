import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {RangeDatePicker} from '../src/index.js';
import '../../../storybook/common.scss';

storiesOf('RangeDatePicker', module)
  .add('default', () => <RangeDatePicker />)

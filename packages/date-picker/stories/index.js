import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { DatePicker } from '../src/index.js';
import '../../../storybook/common.scss';

storiesOf('DatePicker', module)
  .add('default', () => <DatePicker onClick={action('clicked')}>New component</DatePicker>)

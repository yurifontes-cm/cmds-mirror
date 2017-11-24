import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Select } from '../src/index.js';

storiesOf('Select', module)
  .add('with text', () => <Select onClick={action('clicked')}>New component</Select>)

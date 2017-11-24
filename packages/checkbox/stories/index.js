import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Checkbox } from '../src/index.js';

storiesOf('Checkbox', module)
  .add('with text', () => <Checkbox onClick={action('clicked')}>New component</Checkbox>)

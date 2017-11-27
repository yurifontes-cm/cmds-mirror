import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Spacing } from '../src/index.js';

storiesOf('Spacing', module)
  .add('with text', () => <Spacing onClick={action('clicked')}>New component</Spacing>)

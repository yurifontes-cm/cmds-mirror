import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Spinner } from '../src/index.js';

storiesOf('Spinner', module)
  .add('with text', () => <Spinner onClick={action('clicked')}>New component</Spinner>)

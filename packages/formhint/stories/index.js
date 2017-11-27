import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import './stories.scss';
import { FormHint } from '../src/index.js';

storiesOf('FormHint', module)
  .add('with text', () => <FormHint onClick={action('clicked')}>New component</FormHint>)

import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import { Icon } from '../src/index.js';

storiesOf('Icon', module)
  .add('with text', () => <Icon onClick={action('clicked')}>New component</Icon>)

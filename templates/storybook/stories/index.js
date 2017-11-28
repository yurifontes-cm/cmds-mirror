import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import './stories.scss';
import { {{Name}} } from '../src/index.js';

storiesOf('{{Name}}', module)
  .add('with text', () => <{{Name}} onClick={action('clicked')}>New component</{{Name}}>)

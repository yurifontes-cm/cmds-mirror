import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { InputSelect } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('InputSelect', module)
  .add('default', () => <InputSelect onClick={action('clicked')}>New component</InputSelect>)

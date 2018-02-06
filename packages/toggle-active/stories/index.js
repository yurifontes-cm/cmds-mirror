import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { ToggleActive } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('ToggleActive', module)
  .add('default', () => <ToggleActive onClick={action('clicked')}>New component</ToggleActive>)

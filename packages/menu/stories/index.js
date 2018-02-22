import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Menu } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Menu', module)
  .add('default', () => <Menu onClick={action('clicked')}>New component</Menu>)

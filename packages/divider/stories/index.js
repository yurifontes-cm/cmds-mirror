import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Divider } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Divider', module)
  .add('default', () => <Divider onClick={action('clicked')}>New component</Divider>)

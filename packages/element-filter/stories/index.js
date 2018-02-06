import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { ElementFilter } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('ElementFilter', module)
  .add('default', () => <ElementFilter onClick={action('clicked')}>New component</ElementFilter>)

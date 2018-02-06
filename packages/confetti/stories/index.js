import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Confetti } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Confetti', module)
  .add('default', () => <Confetti />)

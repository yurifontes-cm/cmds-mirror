import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { {{Name}} } from '../src/index.js';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('{{Name}}', module)
  .add('default', () => <{{Name}} onClick={action('clicked')}>New component</{{Name}}>)

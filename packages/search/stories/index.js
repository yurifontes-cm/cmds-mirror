import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Search } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Search', module)
  .add('default', () => <Search onClick={action('clicked')}>New component</Search>)

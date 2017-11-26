import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { EditInline } from '../src/index.js';

storiesOf('EditInline', module)
  .add('with text', () => <EditInline onClick={action('clicked')}>New component</EditInline>)

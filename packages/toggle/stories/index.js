import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Toggle } from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Toggle', module)
  .add('default', () => (
    <form>
      <Toggle
        defaultChecked="true"
        title="Journey"
        labelName="journey-switch"
      />
    </form>
  ));

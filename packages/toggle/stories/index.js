import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Toggle } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

const logFn = () => {
  console.log('weee');
}

const isChecked = true;

storiesOf('Toggle', module)
  .add('default', () => (
    <form>
      <Toggle
        onChange={logFn}
        title="Journey"
        inputName="journey-switch"
      />
    </form>
  ));

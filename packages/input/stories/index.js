import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import {Input} from '../src/index.js';

import './stories.scss';

storiesOf('Input', module).add('Standard', () => <Input label="Standard input" />);

storiesOf('Input', module).add('Placeholder', () => <Input label="Standard with placeholder" placeholder="wat" />);

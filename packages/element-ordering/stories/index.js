import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {ElementOrdering} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('ElementOrdering', module)
    .add('default', () => <ElementOrdering onClick={action('clicked')}>New component</ElementOrdering>);

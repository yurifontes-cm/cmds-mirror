import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import './stories.scss';
import '../../../storybook/common.scss';

import {Spinner} from '../src/index.js';

storiesOf('Spinner', module).add('basic', () => <Spinner />);

storiesOf('Spinner', module).add('small', () => <Spinner size="small" />);

storiesOf('Spinner', module).add('large', () => <Spinner size="large" />);

storiesOf('Spinner', module).add('aligned center', () => (<Spinner align="center"
    size="large"
                                                          />));

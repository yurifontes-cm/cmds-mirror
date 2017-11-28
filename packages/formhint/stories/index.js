import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import './stories.scss';
import {FormHint} from '../src/index.js';

storiesOf('FormHint', module).add('description', () => <FormHint description="this would be under an input" />);
storiesOf('FormHint', module).add('invalid and error', () => <FormHint isInvalid={true} errorMessage="noooo" />);

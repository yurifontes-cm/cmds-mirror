import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import '../src/index.scss';

storiesOf('Spacing', module)
    .add('Default', () => <div>Hello I am a demo</div>);

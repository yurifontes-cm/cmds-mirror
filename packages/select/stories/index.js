import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Select} from '../src/index.js';
import './stories.scss';

storiesOf('Select', module).add('with text', () => (
<div className="example">
    <Select>
        <option disabled>Select...</option>
        <option>wat</option>
        <option>hokay</option>
    </Select>
</div>
));

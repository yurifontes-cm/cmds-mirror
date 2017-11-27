import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {ClickOutside} from '../src/index.js';

storiesOf('ClickOutside', module).add('Show visibility', () => (
    <ClickOutside>
        <div>I am visible</div>
    </ClickOutside>
));

storiesOf('ClickOutside', module).add('With a callback', () => (
    <ClickOutside>
        <div>I am visible</div>
    </ClickOutside>
));

storiesOf('ClickOutside', module).add('Exclude an id', () => (
    <ClickOutside>
        <div>I am visible</div>
    </ClickOutside>
));

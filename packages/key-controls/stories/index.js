import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {KeyControls} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

const escapeFunc = () => alert('escape!');
const downFunc = () => alert('down!');

storiesOf('KeyControls', module).add('default', () => (
    <KeyControls
        keyMap={{
            esc: escapeFunc,
            escape: escapeFunc,
            arrowdown: downFunc,
        }}
    >
        <div>
         Press down or escape
        </div>
    </KeyControls>
));

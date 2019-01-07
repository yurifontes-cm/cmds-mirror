import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import { Toast } from '../src/index.js';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Toast', module)
    .add('default', () => (
        <Toast>
            <h3 className="cmds-toast__heading">Journey off</h3>
            <p>No new subscribers will enter the journey.</p>
            <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
        </Toast>
    ))
    .add('suggestion (green)', () => (
        <Toast appearance="suggestion">
            <h3 className="cmds-toast__heading">Sign up forms</h3>
            <p>
                Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.
            </p>
        </Toast>
    ));

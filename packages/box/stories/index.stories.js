import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';
import { Box } from '../src/index.js';

import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Box', module)
    .add('original version', () => <Box className="cmds-spacing--inner-x-large cmds-spacing--outer-large">This is some text</Box>)
    .add('dark version', () => (
        <Box appearance="dark"
className="cmds-spacing--inner-x-large cmds-spacing--outer-large">
            <p>Send your first email</p>
            <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
        </Box>
    ));

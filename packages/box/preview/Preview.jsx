import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Box } from '../src/index.js';

import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Original',
        component: () => <Box className="cmds-spacing--inner-x-large cmds-spacing--outer-large">This is some text</Box>
    },
    {
        name: 'Dark',
        component: () => (
            <Box appearance="dark"
className="cmds-spacing--inner-x-large cmds-spacing--outer-large">
                <p>Send your first email</p>
                <p>Try our drag-and-drop email builder, and send an email up to 5 people for free.</p>
            </Box>
        )
    }
];

export { Preview };

import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cm-utils/polyfills';

import { FormHint } from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <div>
                <div style={{ padding: '1rem', backgroundColor: '#666' }} />
                <FormHint description="this would be under an input" />
                <div style={{ padding: '1rem', backgroundColor: '#666' }} />
            </div>
        )
    },
    {
        name: 'Invalid with error',
        component: () => (
            <div>
                <div style={{ padding: '1rem', backgroundColor: '#666' }} />
                <FormHint errorMessage="noooo"
isInvalid={true} />
                <div style={{ padding: '1rem', backgroundColor: '#666' }} />
            </div>
        )
    },
    {
        name: 'No block spacing',
        component: () => (
            <div>
                <div style={{ padding: '1rem', backgroundColor: '#666' }} />
                <FormHint block={false}
errorMessage="noooo"
isInvalid={true} />
                <div style={{ padding: '1rem', backgroundColor: '#666' }} />
            </div>
        )
    }
];

export { Preview };

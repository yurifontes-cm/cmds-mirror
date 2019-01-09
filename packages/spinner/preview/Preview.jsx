import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';

import { Spinner } from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => <Spinner />
    },
    {
        name: 'Small',
        component: () => <Spinner size="small" />
    },
    {
        name: 'Large',
        component: () => <Spinner size="large" />
    },
    {
        name: 'Aligned center',
        component: () => (<Spinner align="center"
size="large" />)
    }
];

export { Preview };

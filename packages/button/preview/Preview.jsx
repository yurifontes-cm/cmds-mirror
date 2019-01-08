import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const MyWorkingComponent = () => <div>This definitely works</div>;

const examples = [
    {
        name: 'It might work',
        component: MyWorkingComponent
    }
];

export { Preview };

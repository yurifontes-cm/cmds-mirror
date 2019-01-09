import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Toast } from '../src/index.js';
import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <Toast>
                <h3 className="cmds-toast__heading">Journey off</h3>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        )
    },
    {
        name: 'Suggestion',
        component: () => (
            <Toast appearance="suggestion">
                <h3 className="cmds-toast__heading">Sign up forms</h3>
                <p>
                    Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.
                </p>
            </Toast>
        )
    }
];

export { Preview };

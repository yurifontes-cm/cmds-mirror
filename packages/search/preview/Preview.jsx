import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Search } from '../src/index.js';
import { Button } from '@cmds/button';
import '@cm-utils/polyfills';

const Restrict = ({ children }) => (
    <div style={{ maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', padding: '2rem' }}>{children}</div>
);

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const MyWorkingComponent = () => <div>This definitely works</div>;

const examples = [
    {
        name: 'Default',
        component: () => (
            <Restrict>
                <Search label="Standard input" />
            </Restrict>
        )
    },
    {
        name: 'Placeholder',
        component: () => (
            <Restrict>
                <Search label="Standard with placeholder"
placeholder="wat" />
            </Restrict>
        )
    },
    {
        name: 'Description',
        component: () => (
            <Restrict>
                <Search description="Write in the input"
label="Standard with description" />
            </Restrict>
        )
    },
    {
        name: 'Error',
        component: () => (
            <Restrict>
                <Search errorMessage="Uh oh! Spaghettio"
isInvalid={true}
label="Standard with error" />
            </Restrict>
        )
    },
    {
        name: 'Disabled',
        component: () => (
            <Restrict>
                <Search disabled={true}
label="Disabled" />
            </Restrict>
        )
    },
    {
        name: 'With button',
        component: () => (
            <Restrict>
                <div className="cmds-grid cmds-grid--fluid">
                    <Search label="Standard input" />
                    <Button>Search</Button>
                </div>
            </Restrict>
        )
    }
];

export { Preview };

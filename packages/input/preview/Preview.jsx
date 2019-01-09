import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import '@cm-utils/polyfills';
import { Input } from '../src/index.js';
import { Button } from '@cmds/button';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => <Input label="Standard input" />
    },
    {
        name: 'Focused',
        component: () => (<Input isFocused={true}
label="Standard with focus"
placeholder="The focus should be here" />)
    },
    {
        name: 'Placeholder',
        component: () => (<Input label="Standard with placeholder"
placeholder="wat" />)
    },
    {
        name: 'Description',
        component: () => (<Input description="Write in the input"
label="Standard with description" />)
    },
    {
        name: 'Error',
        component: () => (<Input errorMessage="Uh oh! Spaghettio"
isInvalid={true}
label="Standard with error" />)
    },
    {
        name: 'Disabled',
        component: () => (<Input disabled={true}
label="Disabled" />)
    },
    {
        name: 'Label hidden',
        component: () => (<Input hideLabel={true}
label="Hide me!" />)
    },
    {
        name: 'Required prop and required star',
        component: () => (<Input label="Hide me!"
required={true}
showRequiredStar={true} />)
    },
    {
        name: 'Button added',
        component: () => (
            <div className="cmds-grid cmds-grid--fluid">
                <Input id="input-required"
label="Your alias"
required={true}
showRequiredStar={true} />
                <Button>Search</Button>
            </div>
        )
    }
];

export { Preview };

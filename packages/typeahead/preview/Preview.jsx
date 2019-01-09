import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Typeahead } from '../src/Typeahead';

import { Button } from '@cmds/button';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const typeahead = () => (
    <div>
        <Typeahead
            hideLabel={true}
            items={['jimmy', 'bob', 'john']}
            onChange={() => {}}
            onSelect={selected => {
                action('selected: ' + selected);
            }}
        />
        <br />
    </div>
);

const typeaheadPlaceholder = () => (
    <div>
        <Typeahead
            hideLabel={true}
            items={['jimmy', 'bob', 'john']}
            placeholder="Enter some text please..."
        />
    </div>
);

const typeaheadError = () => (
    <div>
        <Typeahead
            errorMessage="I am invalid"
            hideLabel={true}
            isInvalid={true}
            items={['jimmy', 'bob', 'john']}
        />
    </div>
);

const typeaheadButton = () => (
    <div>
        <div className="cmds-grid cmds-grid--fluid">
            <Typeahead
                hideLabel={true}
                items={['jimmy', 'bob', 'john']}
                onChange={() => {}}

                onSelect={selected => {
                    action('selected: ' + selected);
                }}
            />
            <Button>Search</Button>
        </div>
        <br />
    </div>
);

const examples = [
    {
        name: 'Default typeahead',
        component: typeahead
    },
    {
        name: 'Typeahead with placeholder',
        component: typeaheadPlaceholder
    },
    {
        name: 'Typeahead with error',
        component: typeaheadError
    },
    {
        name: 'Typeahead with button',
        component: typeaheadButton
    }
];

export {Preview};

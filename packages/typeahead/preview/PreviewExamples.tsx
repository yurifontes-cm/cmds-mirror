import React, {Component} from 'react';
import {Typeahead} from '../src/Typeahead';
import {Button} from '@cmds/button';

const typeahead = () => (
    <div>
        <Typeahead
            hideLabel={true}
            id="First"
            label="First"
            items={['jimmy', 'bob', 'john']}
            onChange={() => {}}
            onSelect={selected => {
                console.log('selected: ' + selected);
            }}
        />
        <br />
    </div>
);

const typeaheadPlaceholder = () => (
    <div>
        <Typeahead id="second" label="second" hideLabel={true} items={['jimmy', 'bob', 'john']} placeholder="Enter some text please..." />
    </div>
);

const typeaheadError = () => (
    <div>
        <Typeahead id="third" label="third" errorMessage="I am invalid" hideLabel={true} isInvalid={true} items={['jimmy', 'bob', 'john']} />
    </div>
);

const typeaheadButton = () => (
    <div>
        <div className="cmds-grid cmds-grid--fluid">
            <Typeahead
                id="fourth"
                label="fourth"
                hideLabel={true}
                items={['jimmy', 'bob', 'john']}
                onChange={() => {}}
                onSelect={selected => {
                    console.log('selected: ' + selected);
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

export {examples};

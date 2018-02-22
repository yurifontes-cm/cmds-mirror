import React from 'react';
import {Typeahead} from '../../typeahead/src';

const names = ['jimmy', 'bob', 'john'];
const BasicUsage = () => (
    <React.Fragment>
        <h2 className="cmds-heading-title">Normal Typeahead</h2>
        <Typeahead hideLabel={true}
            items={names}
            onChange={() => {}}
            onSelect={() => {}}
        />

        <h2 className="cmds-heading-title">Typeahead with label</h2>
        <Typeahead items={names}
            label="Choose your mate"
            onChange={() => {}}
            onSelect={() => {}}
        />

        <h2 className="cmds-heading-title">Typeahead with placeholder</h2>
        <Typeahead hideLabel={true}
            items={names}
            placeholder="Enter some text please..."
        />

        <h2 className="cmds-heading-title">Error Typeahead</h2>
        <Typeahead errorMessage="I am invalid"
            hideLabel={true}
            isInvalid={true}
            items={names}
            items={['jimmy', 'bob', 'john']}
        />

        <h2 className="cmds-heading-title">Disabled</h2>
        <Typeahead hideLabel={true}
            items={names}
            items={['jimmy', 'bob', 'john']}
        />
    </React.Fragment>
);

export {BasicUsage};

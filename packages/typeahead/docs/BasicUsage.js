import React from 'react';
import {Typeahead} from '../../typeahead/src';

const names = ['jimmy', 'bob', 'john'];
const BasicUsage = () => (
    <div>
        <p>Normal Typeahead</p>
        <Typeahead hideLabel={true}
            items={names}
            onChange={() => {}}
            onSelect={() => {}}
        />
        <p>Typeahead with label</p>
        <Typeahead items={names}
            label="Choose your mate"
            onChange={() => {}}
            onSelect={() => {}}
        />
        <p>Typeahead with placeholder</p>

        <Typeahead hideLabel={true}
            items={names}
            placeholder="Enter some text please..."
        />
        <p>Error Typeahead</p>

        <Typeahead hideLabel={true}
            items={names}
            items={['jimmy', 'bob', 'john']}
            validationError="I am invalid please help"
        />
        <p>Disabled</p>

        <Typeahead hideLabel={true}
            items={names}
            items={['jimmy', 'bob', 'john']}
        />
    </div>
);

export {BasicUsage};

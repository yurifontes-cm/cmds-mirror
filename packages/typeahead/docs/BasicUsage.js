import React from 'react';
import {Typeahead} from '../../typeahead/src';

const BasicUsage = () => (
    <div>
        <p>Normal Typeahead</p>
        <Typeahead items={['jimmy', 'bob', 'john']}
            onChange={() => {}}
            onSelect={() => {}}
        />
        <p>Typeahead with label</p>
        <Typeahead items={['jimmy', 'bob', 'john']}
            label="Choose your mate"
            onChange={() => {}}
            onSelect={() => {}}
        />
        <p>Typeahead with placeholder</p>
        <Typeahead items={['jimmy', 'bob', 'john']}
            placeholder="Enter some text please..."
        />
        <p>Error Typeahead</p>
        <Typeahead isInvalid={true}
            items={['jimmy', 'bob', 'john']}
            validationError="I am invalid please help"
        />
        <p>Disabled</p>
        <Typeahead isDisabled={true}
            items={['jimmy', 'bob', 'john']}
        />
    </div>
);

export {BasicUsage};

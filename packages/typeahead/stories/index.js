import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Typeahead} from '../src/Typeahead';

const normalTypeahead = () => {
    const items = ['jimmy', 'bob', 'john'];

    return (
        <div>
            <Typeahead
                items={items}
                onChange={() => {}}
                onClick={action('clicked')}
                onSelect={selected => {
                    action('selected: ' + selected);
                }}
                placeholder="Enter some text please..."
            />
            <br />
        </div>
    );
};

storiesOf('Typeahead', module)
    .add('Normal Typeahead', normalTypeahead)
    .add('Error Typeahead', () => (
        <div>
            <Typeahead
                isInvalid={true}
                items={['jimmy', 'bob', 'john']}
                onChange={x => {
                    console.log('change' + x);
                }}
                onClick={action('clicked')}
                onSelect={x => {
                    console.log(x);
                }}
                validationError="I am invalid please help"
            />
        </div>
    ));

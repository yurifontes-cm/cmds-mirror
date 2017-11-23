import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Typeahead} from '../src/Typeahead';

storiesOf('Typeahead', module).add('with text', () => (
    <div>
        <Typeahead
            items={['jimmy', 'bob', 'john']}
            onChange={x => {
                console.log('change' + x);
            }}
            onClick={action('clicked')}
            onSelect={x => {
                console.log(x);
            }}
        />
        <br />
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
        />
    </div>
));

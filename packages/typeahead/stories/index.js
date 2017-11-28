import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Typeahead} from '../src/Typeahead';
import '../../../storybook/common.scss';

storiesOf('Typeahead', module)
    .add('Normal Typeahead', () => (
        <div>
            <Typeahead
                hideLabel={true}
                items={['jimmy', 'bob', 'john']}
                onChange={() => {}}
                onClick={action('clicked')}
                onSelect={selected => {
                    action('selected: ' + selected);
                }}
            />
            <br />
        </div>
    ))
    .add('with Placeholder', () => (
        <div>
            <Typeahead
                hideLabel={true}
                items={['jimmy', 'bob', 'john']}
                onClick={action('clicked')}
                placeholder="Enter some text please..."
            />
        </div>
    ))
    .add('with Error', () => (
        <div>
            <Typeahead
                hideLabel={true}
                isInvalid={true}
                items={['jimmy', 'bob', 'john']}
                onClick={action('clicked')}
                validationError="I am invalid please help"
            />
        </div>
    ));

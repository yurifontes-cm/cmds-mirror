import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';
import '@cm-utils/polyfills';
import { Typeahead } from '../src/Typeahead';
import { Button } from '@cmds/button';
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
                errorMessage="I am invalid"
                hideLabel={true}
                isInvalid={true}
                items={['jimmy', 'bob', 'john']}
                onClick={action('clicked')}
            />
        </div>
    ))
    .add('With button', () => (
        <div>
            <div className="cmds-grid cmds-grid--fluid">
                <Typeahead
                    hideLabel={true}
                    items={['jimmy', 'bob', 'john']}
                    onChange={() => {}}
                    onClick={action('clicked')}
                    onSelect={selected => {
                        action('selected: ' + selected);
                    }}
                />
                <Button>Search</Button>
            </div>
            <br />
        </div>
    ));

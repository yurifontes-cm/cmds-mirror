import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';

import {Input} from '../src/index.js';

import './stories.scss';

storiesOf('Input', module).add('Standard', () => <Input label="Standard input" />);

storiesOf('Input', module).add('Placeholder', () => (<Input label="Standard with placeholder"
    placeholder="wat"
/>));

storiesOf('Input', module).add('Description', () => (<Input description="Write in the input"
    label="Standard with description"
/>));

storiesOf('Input', module).add('Error', () => (<Input errorMessage="Uh oh! Spaghettio"
    isInvalid={true}
    label="Standard with error"
/>));

storiesOf('Input', module).add('Disabled', () => (<Input disabled={true}
    label="Disabled"
                                                  />));
storiesOf('Input', module).add('Label hidden', () => (<Input label="Hide me!" hideLabel
                                                  />));

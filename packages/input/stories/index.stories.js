import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import '@cm-utils/polyfills';
import { Input } from '../src/index.js';
import { Button } from '../../button/src/index.js';

import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Input', module).add('Standard', () => <Input label="Standard input" />);

storiesOf('Input', module).add('Focused', () => (
    <Input isFocused={true}
label="Standard with focus"
placeholder="The focus should be here" />
));

storiesOf('Input', module).add('Placeholder', () => (<Input label="Standard with placeholder"
placeholder="wat" />));

storiesOf('Input', module).add('Description', () => (<Input description="Write in the input"
label="Standard with description" />));

storiesOf('Input', module).add('Error', () => (<Input errorMessage="Uh oh! Spaghettio"
isInvalid={true}
label="Standard with error" />));

storiesOf('Input', module).add('Disabled', () => (<Input disabled={true}
label="Disabled" />));

storiesOf('Input', module).add('Label hidden', () => (<Input hideLabel={true}
label="Hide me!" />));

storiesOf('Input', module).add('Required prop and required star', () => (<Input label="Hide me!"
required={true}
showRequiredStar={true} />));

storiesOf('Input', module).add('Button added', () => (
    <div className="cmds-grid cmds-grid--fluid">
        <Input id="input-required"
label="Your alias"
required={true}
showRequiredStar={true} />
        <Button>Search</Button>
    </div>
));

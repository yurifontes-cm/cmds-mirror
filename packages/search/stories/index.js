import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Search} from '../src/index.js';
import {Button} from '@cmds/button';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

const Restrict = ({children}) => (
    <div style={{maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', padding: '2rem'}}>{children}</div>
);

storiesOf('Search', module).add('Standard', () => (
    <Restrict>
        <Search label="Standard input" />
    </Restrict>
));

storiesOf('Search', module).add('Placeholder', () => (
    <Restrict>
        <Search label="Standard with placeholder"
            placeholder="wat"
        />
    </Restrict>
));

storiesOf('Search', module).add('Description', () => (
    <Restrict>
        <Search description="Write in the input"
            label="Standard with description"
        />
    </Restrict>
));

storiesOf('Search', module).add('Error', () => (
    <Restrict>
        <Search errorMessage="Uh oh! Spaghettio"
            isInvalid={true}
            label="Standard with error"
        />
    </Restrict>));

storiesOf('Search', module).add('Disabled', () => (
    <Restrict>
        <Search disabled={true}
            label="Disabled"
        />
    </Restrict>));

storiesOf('Search', module).add('With button', () => (
    <Restrict>
        <div className="cmds-grid cmds-grid--fluid">
            <Search label="Standard input" />
            <Button>Search</Button>
        </div>
    </Restrict>
));

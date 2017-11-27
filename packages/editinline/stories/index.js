import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import './stories.scss';

import {EditInline} from '../src/index.js';

storiesOf('EditInline', module).add('basic', () => (
    <EditInline editableText="My new Segment"
        editableTextTitle="Edit"
        onSave={() => {}}
        showSaveButton={true}
        textValue="Save"
    />
));

import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

import {EditInline} from '../src/index.js';

storiesOf('EditInline', module).add('basic', () => (
    <div style={{padding: '2rem'}}>
        <EditInline editableText="My new Segment"
            editableTextTitle="Edit"
            onSave={() => {}}
            showSaveButton={false}
            textValue="Save"
        />
    </div>
));

storiesOf('EditInline', module).add('show save button', () => (
    <div style={{padding: '2rem'}}>
        <EditInline editableText="My new Segment"
            editableTextTitle="Edit"
            onSave={() => {}}
            showSaveButton={true}
            textValue="Save"
        />
    </div>
));

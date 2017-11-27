import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import '@cmds/css-core/index.scss';

import {EditInline} from '../src/index.js';

storiesOf('EditInline', module)
  .add('basic', () => <EditInline 
    editableText="wat" 
    editableTextTitle="hokay" 
    onSave={() => {}} 
    showSaveButton={true} 
  />);


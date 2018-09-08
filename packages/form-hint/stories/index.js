import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';
import {FormHint} from '../src/index.js';

storiesOf('FormHint', module).add('description', () => (
    <div>
        <div style={{padding: '1rem', backgroundColor: '#666'}} />
        <FormHint description="this would be under an input" />
        <div style={{padding: '1rem', backgroundColor: '#666'}} />
    </div>
));
storiesOf('FormHint', module).add('invalid and error', () => (
    <div>
        <div style={{padding: '1rem', backgroundColor: '#666'}} />
        <FormHint errorMessage="noooo"
            isInvalid={true}
        />
        <div style={{padding: '1rem', backgroundColor: '#666'}} />
    </div>
));

storiesOf('FormHint', module).add('no block', () => (
    <div>
        <div style={{padding: '1rem', backgroundColor: '#666'}} />
        <FormHint block={false}
            errorMessage="noooo"
            isInvalid={true}
        />
        <div style={{padding: '1rem', backgroundColor: '#666'}} />
    </div>
));

import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import '../../../storybook/common.scss';
import {FormHint} from '../src/index.js';

storiesOf('FormHint', module).add('description', () => <FormHint description="this would be under an input" />);
storiesOf('FormHint', module).add('invalid and error', () => (<FormHint errorMessage="noooo"
    isInvalid={true}
/>));
storiesOf('FormHint', module).add('errorPlacement absolute', () => (
    <FormHint errorMessage="noooo"
        errorPlacement="absolute"
        isInvalid={true}
    />
));

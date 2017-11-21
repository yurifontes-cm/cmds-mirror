import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Button, Welcome} from '../src/Button';

storiesOf('Button', module)
    .add('Default', () => <Button text="Hello Button" />)
    .add('with some emoji', () => <Button text="😀 😎 👍 💯" />)
    .add('Danger', () => (<Button isDanger={true}
        text="Hello Button"
                          />))
    .add('Secondary', () => (<Button isSecondary={true}
        text="Hello Button"
                             />))
    .add('disabled', () => (<Button disabled={true}
        text="Hello Button"
                            />));

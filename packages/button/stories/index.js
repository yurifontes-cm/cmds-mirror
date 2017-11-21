import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import { Button, Welcome } from '../src/Button';

storiesOf('Button', module)
  .add('Default', () => <Button text="Hello Button" />)
  .add('with some emoji', () => <Button text="😀 😎 👍 💯" />)
  .add('Danger', () => <Button text="Hello Button" isDanger={true} />)
  .add('Secondary', () => <Button text="Hello Button" isSecondary={true} />)
  .add('disabled', () => <Button text="Hello Button" disabled={true} />);

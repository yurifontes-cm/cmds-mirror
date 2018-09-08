import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { Textarea } from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Textarea', module)
  .add('default', () => (
    <Textarea
        id="textarea-standard"
        label="Eat food"
    >{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
));

storiesOf('Textarea', module)
  .add('automatically focussed', () => (
    <Textarea
        isFocused={true}
        id="textarea-focussed"
        label="FOCUS!"
    />
));

storiesOf('Textarea', module)
  .add('with placeholder', () => (
    <Textarea
        id="textarea-placeholder"
        label="Eat food"
        placeholder="Tofu, eggs, cheese, omelette!"
    />
));

storiesOf('Textarea', module)
  .add('with pre-filled text', () => (
    <Textarea
        id="textarea-pre-filled"
        label="Eat food"
    >
        I will eat all the food, I promise!
    </Textarea>
));

storiesOf('Textarea', module)
  .add('with description', () => (
    <Textarea
        description="Some of the foods you like to eat should be written in this box."
        id="textarea-description"
        label="Eat food"
    >Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.</Textarea>
));

storiesOf('Textarea', module)
  .add('with hidden label', () => (
    <Textarea
        hideLabel={true}
        id="textarea-hidden-label"
        label="Eat food"
    >Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.</Textarea>
));

storiesOf('Textarea', module)
  .add('with required prop and required star', () => (
    <Textarea
        id="textarea-star"
        label="Eat food"
        required={true}
        showRequiredStar={true}
    >Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.</Textarea>
));

storiesOf('Textarea', module)
  .add('with error message', () => (
    <Textarea
        errorMessage="Oh no, you need to add more content"
        id="textarea-error-message"
        isInvalid={true}
        label="Eat food"
    >Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.</Textarea>
));

storiesOf('Textarea', module)
  .add('disabled state', () => (
    <Textarea
        disabled={true}
        id="textarea-disabled"
        label="Eat food"
    >You cannot click in here</Textarea>
));
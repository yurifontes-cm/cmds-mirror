import React from 'react';

import {storiesOf} from '@storybook/react';
import 'cm-polyfill';
import {Checkbox} from '../src/index.js';

import './stories.scss';
import '../../../storybook/common.scss';

storiesOf('Checkbox', module)
    .add('default', () => (<Checkbox id="book-copy"
        label="Please send me a copy of the book" />))
    .add('multi line', () => (
        <div
            style={
                {
                    width: '15rem',
                }
            }
        >
            <Checkbox id="lyrics"
            label="You said love is a lie, it will stay lest you try, you said I don’t love you that’s not true" />
        </div>
        )
    )
    .add('hide label', () => (<Checkbox id="book-copy2"
        label="Please send me a copy of the book"
        hideLabel={true} />))
    .add('disabled', () => (<Checkbox disabled={true}
        id="disabled"
        label="Disabled checkbox" />))
    .add('pre-checked', () => (<Checkbox defaultChecked={true}
        id="checked"
        label="Pre-checked checkbox" />))
    .add('pre-checked and disabled', () => (<Checkbox checked={true}
        disabled={true}
        id="checked"
        label="Bring me tacos" />))
    .add('invalid with error message', () => (
        <React.Fragment>
            <Checkbox
                containerClassName="cmds-spacing--outer"
                errorMessage="Sorry, but that is not a valid move in Chess"
                id="invalid"
                isInvalid={true}
                label="You cannot do that"
            />
            <Checkbox
                errorMessage="Sorry, but that is not a valid move in Chess"
                id="invalid"
                isInvalid={true}
                label="You cannot do that"
            />
        </React.Fragment>
    ))
    .add('with description', () => (
        <Checkbox description="A hauntingly beautiful flavour that will melt in your mouth"
            id="description"
            label="Chocolate" />
    ))
    .add('required', () => (
        <Checkbox
            description="A hauntingly beautiful flavour that will melt in your mouth"
            id="description"
            label="Chocolate"
            required={true}
        />
    ))
    .add('required star', () => (
        <Checkbox
            description="A hauntingly beautiful flavour that will melt in your mouth"
            id="description"
            label="Chocolate"
            required={true}
            showRequiredStar={true}
        />
    ));

import React, {Component} from 'react';
import {Textarea} from '../src';



const defaultTextarea = () => (
    <Textarea id="textarea-standard" label="Eat food">{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
);

const automaticFocus = () => <Textarea isFocused={true} id="textarea-focussed" label="FOCUS!" />;

const placeholder = () => <Textarea id="textarea-placeholder" label="Eat food" placeholder="Tofu, eggs, cheese, omelette!" />;

const prefilled = () => (
    <Textarea id="textarea-pre-filled" label="Eat food">
        I will eat all the food, I promise!
    </Textarea>
);

const description = () => (
    <Textarea description={
        <div>
            Some of the <a href="https://cmds.campmon.com">foods you like to eat</a> should be written in this box.
        </div>
    }
    id="textarea-description" label="Eat food">
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork
        belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
    </Textarea>
);

const hiddenLabel = () => (
    <Textarea hideLabel={true} id="textarea-hidden-label" label="Eat food">
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork
        belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
    </Textarea>
);

const requiredPropStar = () => (
    <Textarea id="textarea-star" label="Eat food" required={true} showRequiredStar={true}>
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork
        belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
    </Textarea>
);

const errorMessage = () => (
    <Textarea errorMessage="Oh no, you need to add more content" id="textarea-error-message" isInvalid={true} label="Eat food">
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine pastrami doner pork
        belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
    </Textarea>
);

const disabledState = () => (
    <Textarea disabled={true} id="textarea-disabled" label="Eat food">
        You cannot click in here
    </Textarea>
);

const examples = [
    {
        name: 'Default',
        component: defaultTextarea
    },
    {
        name: 'Automatically focused',
        component: automaticFocus
    },
    {
        name: 'With placeholder',
        component: placeholder
    },
    {
        name: 'With pre-filled text',
        component: prefilled
    },
    {
        name: 'With description',
        component: description
    },
    {
        name: 'With hidden label',
        component: hiddenLabel
    },
    {
        name: 'With required prop and required star',
        component: requiredPropStar
    },
    {
        name: 'With error message',
        component: errorMessage
    },
    {
        name: 'Disabled state',
        component: disabledState
    }
];

export {examples};

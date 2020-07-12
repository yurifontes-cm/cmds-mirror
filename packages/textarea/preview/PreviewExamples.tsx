import React, {useEffect} from 'react';
import {Textarea} from '../src';

const defaultTextarea = () => (
    <Textarea
        id="textarea-standard"
        label="Eat food">{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
);

const automaticFocus = () => <Textarea isFocused={true} id="textarea-focussed" label="FOCUS!" />;

const placeholder = () => (
    <Textarea id="textarea-placeholder" label="Eat food" placeholder="Tofu, eggs, cheese, omelette!" />
);

const prefilled = () => (
    <Textarea id="textarea-pre-filled" label="Eat food">
        I will eat all the food, I promise!
    </Textarea>
);

const description = () => (
    <Textarea
        description={
            <React.Fragment>
                Some of the <a href="https://cmds.campmon.com">foods you like to eat</a> should be written in this box.
            </React.Fragment>
        }
        id="textarea-description"
        label="Eat food">
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine
        pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak
        jerky.
    </Textarea>
);

const hiddenLabel = () => (
    <Textarea hideLabel={true} id="textarea-hidden-label" label="Eat food">
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine
        pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak
        jerky.
    </Textarea>
);

const requiredPropStar = () => (
    <Textarea id="textarea-star" label="Eat food" required={true}>
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine
        pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak
        jerky.
    </Textarea>
);

const errorMessage = () => (
    <Textarea
        errorMessage="Oh no, you need to add more content"
        id="textarea-error-message"
        isInvalid={true}
        label="Eat food">
        Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta swine
        pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak
        jerky.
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
        category: 'Default',
        component: defaultTextarea,
    },
    {
        name: 'Automatically focused',
        category: 'Default',
        component: automaticFocus,
    },
    {
        name: 'With placeholder',
        category: 'Default',
        component: placeholder,
    },
    {
        name: 'With pre-filled text',
        category: 'Default',
        component: prefilled,
    },
    {
        name: 'With description',
        category: 'Default',
        component: description,
    },
    {
        name: 'With hidden label',
        category: 'Default',
        component: hiddenLabel,
    },
    {
        name: 'With required prop and required star',
        category: 'Default',
        component: requiredPropStar,
    },
    {
        name: 'With error message',
        category: 'Default',
        component: errorMessage,
    },
    {
        name: 'Disabled state',
        category: 'Default',
        component: disabledState,
    },
    {
        name: 'Default',
        category: 'Heights',
        component: () => (
            <Textarea
                id="textarea-standard"
                label="Eat food"
                maxLength={500}>{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
        ),
    },
    {
        name: 'Small',
        category: 'Heights',
        component: () => (
            <Textarea
                height="small"
                id="textarea-standard"
                label="Eat food"
                maxLength={500}>{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
        ),
    },
    {
        name: 'Medium',
        category: 'Heights',
        component: () => (
            <Textarea
                height="medium"
                id="textarea-standard"
                label="Eat food"
                maxLength={500}>{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
        ),
    },
    {
        name: 'Large',
        category: 'Heights',
        component: () => (
            <Textarea
                height="large"
                id="textarea-standard"
                label="Eat food"
                maxLength={500}>{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
        ),
    },
    {
        name: 'Default',
        category: 'With counter',
        component: () => (
            <Textarea
                id="textarea-standard"
                label="Eat food"
                isCounterVisible={true}
                maxLength={500}>{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
        ),
    },
    {
        name: 'With description',
        category: 'With counter',
        component: () => (
            <Textarea
                description="Some of the foods you like to eat should be written in this box."
                id="textarea-description"
                label="Eat food"
                isCounterVisible={true}
                maxLength={100}>
                Bacon !% 23 ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin,
                pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow
                drumstick strip steak jerky.
            </Textarea>
        ),
    },
    {
        name: 'With error message',
        category: 'With counter',
        component: () => (
            <Textarea
                errorMessage="Oh no, you need to add more content"
                id="textarea-error-message"
                isCounterVisible={true}
                isInvalid={true}
                label="Eat food"
                maxLength={500}>
                Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip. Pork chicken boudin, pancetta
                swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick
                strip steak jerky.
            </Textarea>
        ),
    },
    {
        name: 'Access DOM of Textarea',
        category: 'ref',
        component: () => {
            const textareaRef = React.createRef();

            useEffect(() => {
                if (!textareaRef.current) return;

                console.log('ref', textareaRef);
            });

            return <div><Textarea ref={textareaRef} id="standard" label="Check console log for the ref" />
            <button onClick={() => {
                textareaRef.current.focus();
            }}>Focus the textarea</button></div>;
        },
    },

];

export {examples};

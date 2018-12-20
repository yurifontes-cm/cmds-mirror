import React from 'react';
import {Textarea} from '@cmds/textarea';
import {CodeBlockExample} from '~components/CodeBlock';
/* eslint-disable max-len */
const TextareaExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Textarea
    id="textarea-default"
    label="Describe your ideal component"
/>`}
            id="textarea-default"
            title="Default"
        >
            <Textarea
                id="textarea-default"
                label="Describe your ideal component"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    isFocused={true}
    id="textarea-autofocus"
    label="Focus on the fox"
/>`}
            id="textarea-autofocus"
            title="Autofocus"
        >
            <Textarea
                isFocused={true}
                id="textarea-autofocus"
                label="Focus on the fox"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    id="textarea-placeholder"
    label="What would you like for breakfast?"
    placeholder="Eggs, spinach, omelette!"
/>`}
            id="textarea-placeholder"
            title="Placeholder"
        >
            <Textarea
                id="textarea-placeholder"
                label="What would you like for breakfast?"
                placeholder="Eggs, spinach, omelette!"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    id="textarea-pre-filled"
    label="What would you like for breakfast?"
>
    I want all the food! 🍣🍕🌮🍔🍜🥞
</Textarea>`}
            id="textarea-prefilled"
            title="Pre-filled text"
        >
            <Textarea
                id="textarea-pre-filled"
                label="What would you like for breakfast?"
            >
                I want all the food! 🍣🍕🌮🍔🍜🥞
            </Textarea>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    id="textarea-placeholder-pre-filled"
    label="What would you like for breakfast?"
    placeholder="Wait are you sure you don’t want any food? 😉"
>
    I want all the food!

    Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

    Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
</Textarea>`}
            id="textarea-placeholder-prefilled"
            title="Placeholder and pre-filled text"
        >
            <Textarea
                id="textarea-placeholder-pre-filled"
                label="What would you like for breakfast?"
                placeholder="Wait are you sure you don’t want any food? 😉"
            >
                {`I want all the food!

Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            </Textarea>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    description="Describe your ideal component in CMDS. Include details about functionality"
    id="textarea-description"
    label="Your description"
/>`}
            id="textarea-description"
            title="Description"
        >
            <Textarea
                description="Describe your ideal component in CMDS. Include details about functionality"
                id="textarea-description"
                label="Your description"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    hideLabel={true}
    id="textarea-hidden-label"
    label="Describe your ideal component"
/>`}
            id="textarea-required"
            title="With required property"
        >
            <Textarea
                hideLabel={true}
                id="textarea-hidden-label"
                label="Describe your ideal component"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    id="textarea-required"
    label="Tell us in 50 words or less why CMDS is important"
    required={true}
    showRequiredStar={true}
/>`}
            id="textarea-hidden-label"
            title="Hidden label"
        >
            <Textarea
                id="textarea-required"
                label="Tell us in 50 words or less why CMDS is important"
                required={true}
                showRequiredStar={true}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Textarea
    errorMessage="Sorry, you need a better description"
    id="textarea-error-message"
    isInvalid={true}
    label="Describe your ideal component"
    required={true}
    showRequiredStar={true}
/>`}
            id="textarea-error"
            title="Error message"
        >
            <Textarea
                errorMessage="Sorry, you need a better description"
                id="textarea-error-message"
                isInvalid={true}
                label="Describe your ideal component"
                required={true}
                showRequiredStar={true}
            />
        </CodeBlockExample>
    </React.Fragment>
);

export {TextareaExamples};

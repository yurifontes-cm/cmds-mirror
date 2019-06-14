import React from 'react';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {CodeBlockExample} from '~components/CodeBlock';

const InputExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Input
    id="input-default"
    label="First name"
    required
/>`}
            id="input-default"
            title="Default"
        >
            <Input
                id="input-default"
                label="First name"
                required={true}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    id="input-focus"
    isFocused={true}
    label="Nickname"
    required
/>`}
            id="input-focus"
            title="With focus"
        >
            <Input
                id="input-focus"
                isFocused={true}
                label="Please type your name"
                required={true}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
/>`}
            id="input-placeholder"
            title="Placeholder"
        >
            <Input
                id="input-placeholder"
                label="Last name"
                placeholder="Smith"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    id="input-required"
    label="Your alias"
    required={true}
    showRequiredStar={true}
/>`}
            id="input-required"
            title="With required property"
        >
            <Input
                id="input-required"
                label="Your alias"
                required={true}
                showRequiredStar={true}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    errorMessage="Uh oh! Spaghettio"
    id="input-error"
    isInvalid={true}
    label="Middle name"
/>`}
            id="input-error"
            title="Error"
        >
            <Input
                errorMessage="Uh oh! Spaghettio"
                id="input-error"
                isInvalid={true}
                label="Middle name"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    id="input-connectright"
    label="Your alias"
    required={true}
    showRequiredStar={true}
    connectRight={<Button>Search</Button>}
/>`}
            id="input-button"
            title="With button"
        >
            <Input id="input-connectright" label="Your alias" required={true} showRequiredStar={true}
                connectRight={<Button>Search</Button>}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
    id="input-error-connectright"
    isInvalid={true}
    label="Your alias"
    required={true}
    showRequiredStar={true}
    connectRight={<Button>Search</Button>}
/>`}
            id="input-button-error"
            title="With button and error"
        >
            <Input
                errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
                id="input-error-connectright"
                isInvalid={true}
                label="Your alias"
                required={true}
                showRequiredStar={true}
                connectRight={<Button>Search</Button>}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    description="This is description text to help clarify"
    id="input-default"
    label="First name"
    required
/>`}
            id="input-description"
            title="Description text"
        >
            <Input
                description="This is description text to help clarify"
                id="input-default"
                label="First name"
                required
            />
        </CodeBlockExample>
    </React.Fragment>
);

export {InputExamples};

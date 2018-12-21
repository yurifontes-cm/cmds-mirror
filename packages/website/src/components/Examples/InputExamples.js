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
            id="select-default"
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
            id="select-focus"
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
            id="select-placeholder"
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
            id="select-required"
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
            id="select-error"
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
            codeString={`<div className="cmds-grid cmds-grid--fluid">
    <Input
        id="input-required"
        label="Your alias"
        required={true}
        showRequiredStar={true}
    />
    <Button>Search</Button>
</div>`}
            id="select-button"
            title="With button"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <Input
                    id="input-required"
                    label="Your alias"
                    required={true}
                    showRequiredStar={true}
                />
                <Button>Search</Button>
            </div>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Input
    description="This is description text to help clarify"
    id="input-default"
    label="First name"
    required
/>`}
            id="select-description"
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

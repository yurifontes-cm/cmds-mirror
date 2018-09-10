import React from 'react';
import {Checkbox} from '@cmds/checkbox';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

const CheckboxExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Checkbox
    id="book-copy"
    label="Please send me a copy of the book"
/>`}
            id="checkbox-default"
            title="Default"
        >
            <Checkbox id="book-copy"
                label="Please send me a copy of the book" />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    disabled={true}
    id="disabled"
    label="Disabled checkbox"
/>`}
            id="checkbox-disabled"
            title="Disabled"
        >
            <Checkbox disabled={true}
                id="disabled"
                label="Disabled checkbox" />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    defaultChecked={true}
    id="checked"
    label="Pre-checked checkbox"
/>`}
            id="pre-checked"
            title="Pre checked"
        >
            <Checkbox defaultChecked={true}
                id="default-checked"
                label="Pre-checked checkbox" />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    checked={true}
    disabled={true}
    id="checked"
    label="Bring me tacos"
/>`}
            id="disabled-checked"
            title="Disabled and checked"
        >
            <Checkbox
                checked={true}
                disabled={true}
                id="disabled-checked"
                label="Bring me tacos"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    errorMessage="Sorry, but that is not a valid move in Chess"
    id="invalid"
    isInvalid={true}
    label="You cannot do that"
/>`}
            id="checkbox-invalid"
            title="Invalid with error message"
        >
            <Checkbox
                errorMessage="Sorry, but that is not a valid move in Chess"
                id="invalid"
                isInvalid={true}
                label="You cannot do that"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="description"
    label="Chocolate"
/>`}
            id="checkbox-description"
            title="With description"
        >
            <Checkbox
                description="A hauntingly beautiful flavour that will melt in your mouth"
                id="description"
                label="Chocolate"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="description"
    label="Chocolate"
    required={true}
/>`}
            id="checkbox-required"
            title="Required"
        >
            <Checkbox
                description="A hauntingly beautiful flavour that will melt in your mouth"
                id="checkbox-required"
                label="Chocolate"
                required={true}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="description"
    label="Chocolate"
    required={true}
    showRequiredStar={true}
/>`}
            id="required-star"
            title="With required star"
        >
            <Checkbox
                description="A hauntingly beautiful flavour that will melt in your mouth"
                id="required-star"
                label="Chocolate"
                required={true}
                showRequiredStar={true}
            />

        </CodeBlockExample>

    </React.Fragment>
);

export {CheckboxExamples};

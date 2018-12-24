import React from 'react';
import {InputSelect} from '@cmds/input-select';
import {Button} from '@cmds/button';
import {CodeBlockExample} from '~components/CodeBlock';

const InputSelectExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<InputSelect
    defaultValue=""
    id="inputselect-default"
    label="Hello, is it me you're looking for?"
>
    <option>minutes</option>
    <option selected={true}
        value="hours"
    >
        hours
    </option>
    <option>days</option>
    <option>months</option>
</InputSelect>`}
            id="inputselect-default"
            title="Default"
        >
            <InputSelect
                defaultValue=""
                id="inputselect-default"
                label="Hello, is it me you're looking for?"
                required="true"
            >
                <option>minutes</option>
                <option selected={true}
                    value="hours"
                >
                    hours
                </option>
                <option>days</option>
                <option>months</option>
            </InputSelect>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<InputSelect
    errorMessage="Uh oh! Spaghettio"
    id="test"
    isInvalid={true}
    label="Default with error"
>
    <option>is this</option>
    <option>real life</option>
    <option>is this just</option>
    <option>fantasy</option>
    <option>caught in a landslide</option>
</InputSelect>`}
            id="inputselect-error"
            title="Error"
        >
            <InputSelect
                errorMessage="Uh oh! Spaghettio"
                id="test"
                isInvalid={true}
                label="With error"
            >
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<InputSelect
    defaultValue=""
    disabled={true}
    id="choose-world"
    label="Disabled"
    selectPlaceHolderText="Please..."
>
    <option>is this</option>
    <option>real life</option>
    <option>is this just</option>
    <option>fantasy</option>
    <option>caught in a landslide</option>
</InputSelect>`}
            id="inputselect-disabled"
            title="Disabled"
        >
            <InputSelect
                defaultValue=""
                disabled={true}
                id="choose-world"
                label="Disabled"
                selectPlaceHolderText="Please..."
            >
                <option>is this</option>
                <option>real life</option>
                <option>is this just</option>
                <option>fantasy</option>
                <option>caught in a landslide</option>
            </InputSelect>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--fluid">
    <InputSelect
        defaultValue=""
        id="choose-character"
        label="With button"
        selectPlaceHolderText="Please..."
    >
        <option>is this</option>
        <option>real life</option>
        <option>is this just</option>
        <option>fantasy</option>
        <option>caught in a landslide</option>
    </InputSelect>
    <Button>Search</Button>
</div>`}
            id="inputselect-with-button"
            title="With button"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <InputSelect
                    defaultValue=""
                    id="choose-character"
                    label="With button"
                    selectPlaceHolderText="Please..."
                >
                    <option>is this</option>
                    <option>real life</option>
                    <option>is this just</option>
                    <option>fantasy</option>
                    <option>caught in a landslide</option>
                </InputSelect>
                <Button>Search</Button>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

export {InputSelectExamples};

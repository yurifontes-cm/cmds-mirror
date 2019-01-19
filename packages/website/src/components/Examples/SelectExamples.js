import React from 'react';
import {Select} from '@cmds/select';
import {CodeBlockExample} from '~components/CodeBlock';
import {Button} from '@cmds/button';

const SelectExamples = () => (
    <React.Fragment>

        <CodeBlockExample
            codeString={`<Select
    id="select-fave-fruit"
    label="What is your preferred fruit?"
    name="q-fruit"
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>`}
            id="select-default"
            title="Default"
        >
            <Select
                id="select-fave-fruit"
                label="What is your preferred fruit?"
                name="q-fruit"
            >
                <option>Apples</option>
                <option>Bananas</option>
                <option>Oranges</option>
            </Select>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Select
    defaultValue=""
    id="select-fruit"
    label="What is your preferred fruit?"
    name="q-fruit"
    placeholderText="Choose a fruit"
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>`}
            id="select-placeholder"
            title="Placeholder"
        >
            <Select
                defaultValue=""
                id="select-fruit"
                label="What is your preferred fruit?"
                name="q-fruit"
                placeholderText="Choose a fruit"
            >
                <option>Apples</option>
                <option>Bananas</option>
                <option>Oranges</option>
            </Select>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--fluid">
    <Select
        defaultValue=""
        id="select-fave-vegetable"
        label="What is your preferred vegetable?"
        name="q-vegetable"
    >
        <option>Carrot</option>
        <option>Potato</option>
        <option>Spinach</option>
    </Select>
    <Button>Choose</Button>
</div>`}
            id="select-button"
            title="With button"
        >
            <div className="cmds-grid cmds-grid--fluid">
                <Select
                    defaultValue=""
                    id="select-fave-vegetable"
                    label="What is your preferred vegetable?"
                    name="q-vegetable"
                >
                    <option>Carrot</option>
                    <option>Potato</option>
                    <option>Spinach</option>
                </Select>
                <Button>Choose</Button>
            </div>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Select
    errorMessage="Please select an option"
    id="select-vegetable"
    isInvalid={true}
    label="What is your preferred vegetable?"
    name="q-vegetable"
>
    <option>Carrot</option>
    <option>Kale</option>
    <option>Spinach</option>
</Select>`}
            id="select-error"
            title="Error"
        >
            <Select
                errorMessage="Please select an option"
                id="select-vegetable"
                isInvalid={true}
                label="What is your preferred vegetable?"
                name="q-vegetable"
            >
                <option>Carrot</option>
                <option>Kale</option>
                <option>Spinach</option>
            </Select>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Select
    id="select-version"
    label="What is your preferred version?"
    name="q-version"
>
    <optgroup label="Group 1">
        <option>Option 1.1</option>
    </optgroup>
    <optgroup label="Group 2">
        <option>Option 2.1</option>
        <option>Option 2.2</option>
    </optgroup>
    <optgroup disabled={true}
        label="Group 3"
    >
        <option>Option 3.1</option>
        <option>Option 3.2</option>
        <option>Option 3.3</option>
    </optgroup>
</Select>`}
            id="select-option-groups"
            title="Option groups"
        >
            <Select
                id="select-version"
                label="What is your preferred version?"
                name="q-version"
            >
                <optgroup label="Group 1">
                    <option>Option 1.1</option>
                </optgroup>
                <optgroup label="Group 2">
                    <option selected={true}>Option 2.1</option>
                    <option>Option 2.2</option>
                </optgroup>
                <optgroup disabled={true}
                    label="Group 3"
                >
                    <option>Option 3.1</option>
                    <option>Option 3.2</option>
                    <option>Option 3.3</option>
                </optgroup>
            </Select>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Select
    id="select-beverage"
    label="What is your preferred beverage?"
    name="q-beverage"
>
    <option>Tea</option>
    <option selected>Coffee</option>
    <option>Milk</option>
    <option>Fruit juice</option>
    <option>Vegetable juice</option>
    <option>Protein shake</option>
    <option>Cola</option>
</Select>`}
            id="select-preselected"
            title="Pre-selected option"
        >
            <Select
                id="select-beverage"
                label="What is your preferred beverage?"
                name="q-beverage"
            >
                <option>Tea</option>
                <option selected={true}>Coffee</option>
                <option>Milk</option>
                <option>Fruit juice</option>
                <option>Vegetable juice</option>
                <option>Protein shake</option>
                <option>Cola</option>
            </Select>
        </CodeBlockExample>

    </React.Fragment>
);

export {SelectExamples};

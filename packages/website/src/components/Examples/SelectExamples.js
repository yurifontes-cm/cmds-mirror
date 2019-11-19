import React, {useState} from 'react';
import {Select} from '@cmds/select';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
import {Button} from '@cmds/button';

const SelectExamples = () => {

    const [selectedValue, setSelectedValue] = useState('');

    return (
        <Spacing childrenSize="large">
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Default</h3>
                <Select
                    id="select-fave-fruit"
                    label="What is your preferred fruit?"
                    name="q-fruit"
                    onChange={(event) => {
                        setSelectedValue(event.currentTarget.value);
                    }}
                    value={selectedValue}>
                    <option>Apples</option>
                    <option>Bananas</option>
                    <option>Oranges</option>
                </Select>
                <CodeBlock>
{`const [selectedValue, setSelectedValue] = useState('');

return (<Select
    id="select-fave-fruit"
    label="What is your preferred fruit?"
    name="q-fruit"
    onChange={(event) => { setSelectedValue(event.currentTarget.value)}}
    value={selectedValue}>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>);`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With placeholder</h3>
                <Select
                    id="select-fruit"
                    label="What is your preferred fruit?"
                    name="q-fruit"
                    placeholderText="Choose a fruit">
                    <option>Apples</option>
                    <option>Bananas</option>
                    <option>Oranges</option>
                </Select>
                <CodeBlock>
{`<Select
    id="select-fruit"
    label="What is your preferred fruit?"
    name="q-fruit"
    placeholderText="Choose a fruit"
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With Button</h3>
                <Select
                    id="select-fave-food"
                    label="What is your preferred food?"
                    name="q-food"
                    connectRight={<Button>Choose</Button>}>
                    <option>Ramen</option>
                    <option>Mie Goreng</option>
                    <option>Beef Pho</option>
                </Select>
                <CodeBlock>
{`<Select
    id="select-fave-food"
    label="What is your preferred food?"
    name="q-food"
    connectRight={
        <Button>Choose</Button>
    }
>
    <option>Ramen</option>
    <option>Mie Goreng</option>
    <option>Beef Pho</option>
</Select>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With error</h3>
                <Select
                    errorMessage="Please select an option"
                    id="select-vegetable"
                    isInvalid={true}
                    label="What is your preferred vegetable?"
                    name="q-vegetable">
                    <option>Carrot</option>
                    <option>Kale</option>
                    <option>Spinach</option>
                </Select>
                <CodeBlock>
{`<Select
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
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Option groups</h3>
                <Select id="select-version" label="What is your preferred version?" name="q-version">
                    <optgroup label="Group 1">
                        <option>Option 1.1</option>
                    </optgroup>
                    <optgroup label="Group 2">
                        <option selected={true}>Option 2.1</option>
                        <option>Option 2.2</option>
                    </optgroup>
                    <optgroup disabled={true} label="Group 3">
                        <option>Option 3.1</option>
                        <option>Option 3.2</option>
                        <option>Option 3.3</option>
                    </optgroup>
                </Select>
                <CodeBlock>
{`<Select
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
</Select>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Pre-selected option</h3>
                <Select id="select-beverage" label="What is your preferred beverage?" name="q-beverage">
                    <option>Tea</option>
                    <option selected={true}>Coffee</option>
                    <option>Milk</option>
                    <option>Fruit juice</option>
                    <option>Vegetable juice</option>
                    <option>Protein shake</option>
                    <option>Cola</option>
                </Select>
                <CodeBlock>
{`<Select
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
</Select>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    );
};

export {SelectExamples};

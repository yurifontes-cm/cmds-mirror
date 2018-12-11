import React from 'react';
import {Select} from '@cmds/select';
import {CodeBlock} from '~components/CodeBlock';
import {Button} from '@cmds/button';

const SelectExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default select</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Select
    label="What is your preferred fruit?"
    name="q-fruit"
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Select
                    label="What is your preferred fruit?"
                    name="q-fruit"
                >
                    <option>Apples</option>
                    <option>Bananas</option>
                    <option>Oranges</option>
                </Select>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="placeholder"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Select with placeholder</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="placeholder">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Select
    label="What is your preferred fruit?"
    name="q-fruit"
    placeholderText="Choose a fruit"
    value=""
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Select
                    label="What is your preferred fruit?"
                    name="q-fruit"
                    placeholderText="Choose a fruit"
                    value=""
                >
                    <option>Apples</option>
                    <option>Bananas</option>
                    <option>Oranges</option>
                </Select>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="button"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Select with button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="button">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<div className="cmds-grid cmds-grid--fluid">
    <Select
        label="What is your preferred vegetable?"
        name="q-vegetable"
        value=""
    >
        <option>Carrot</option>
        <option>Potato</option>
        <option>Spinach</option>
    </Select>
    <Button>Choose</Button>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid">
                    <Select
                        label="What is your preferred vegetable?"
                        name="q-vegetable"
                        value=""
                    >
                        <option>Carrot</option>
                        <option>Potato</option>
                        <option>Spinach</option>
                    </Select>
                    <Button>Choose</Button>
                </div>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="error"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Select with error</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="error">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Select
    errorMessage="Please select an option"
    isInvalid={true}
    label="What is your preferred vegetable?"
    name="q-vegetable"
>
    <option>Carrot</option>
    <option>Kale</option>
    <option>Spinach</option>
</Select>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Select
                    errorMessage="Please select an option"
                    isInvalid={true}
                    label="What is your preferred vegetable?"
                    name="q-vegetable"
                >
                    <option>Carrot</option>
                    <option>Kale</option>
                    <option>Spinach</option>
                </Select>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="optgroup"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Select with option groups</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="optgroup">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Select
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Select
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
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pre-selected"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Select with pre-selected option</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pre-selected">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Select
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Select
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
            </div>
        </div>
    </React.Fragment>
);

export {SelectExamples};

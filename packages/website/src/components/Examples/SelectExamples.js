import React from 'react';
import {Select} from '@cmds/select';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
import {Button} from '@cmds/button';

const SelectExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
                            <Select
                                id="select-fave-fruit"
                                label="What is your preferred fruit?"
                                name="q-fruit"
                            >
                                <option>Apples</option>
                                <option>Bananas</option>
                                <option>Oranges</option>
                            </Select>
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Default Select</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Select with placeholder</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Select with Button</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Select with error</p>
                        </Spacing>
                    </div>
                </div>

                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Select with option groups</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Select with pre-selected option</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Select
    id="select-fave-fruit"
    label="What is your preferred fruit?"
    name="q-fruit"
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>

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
</Select>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {SelectExamples};

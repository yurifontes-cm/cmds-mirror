import React, {useState} from 'react';
import {Select} from '@cmds/select';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
import {Button} from '@cmds/button';

const SelectExamples = () => {

    const [selectedValue, setSelectedValue] = useState('');

    return (
        <React.Fragment>
            <Spacing insideVerticalSize="small">
                <Spacing childrenSize="base">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                        <div className="cmds-grid-12 cmds-grid__item">
                            <Spacing childrenSize="base">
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
                                <p className="doc-small-text" style={{textAlign: 'center'}}>
                                    Default Select
                                </p>
                            </Spacing>
                        </div>
                    </div>
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                        <div className="cmds-grid-12 cmds-grid__item">
                            <Spacing childrenSize="base">
                                <Select
                                    id="select-fruit"
                                    label="What is your preferred fruit?"
                                    name="q-fruit"
                                    placeholderText="Choose a fruit">
                                    <option>Apples</option>
                                    <option>Bananas</option>
                                    <option>Oranges</option>
                                </Select>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>
                                    Select with placeholder
                                </p>
                            </Spacing>
                        </div>
                    </div>
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                        <div className="cmds-grid-12 cmds-grid__item">
                            <Spacing childrenSize="base">
                                <Select
                                    id="select-fave-food"
                                    label="What is your preferred food?"
                                    name="q-food"
                                    connectRight={<Button>Choose</Button>}>
                                    <option>Ramen</option>
                                    <option>Mie Goreng</option>
                                    <option>Beef Pho</option>
                                </Select>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>
                                    Select with Button
                                </p>
                            </Spacing>
                        </div>
                    </div>
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                        <div className="cmds-grid-12 cmds-grid__item">
                            <Spacing childrenSize="base">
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
                                <p className="doc-small-text" style={{textAlign: 'center'}}>
                                    Select with error
                                </p>
                            </Spacing>
                        </div>
                    </div>

                    <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                        <div className="cmds-grid-12 cmds-grid__item">
                            <Spacing childrenSize="base">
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
                                <p className="doc-small-text" style={{textAlign: 'center'}}>
                                    Select with option groups
                                </p>
                            </Spacing>
                        </div>
                    </div>
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                        <div className="cmds-grid-12 cmds-grid__item">
                            <Spacing childrenSize="base">
                                <Select id="select-beverage" label="What is your preferred beverage?" name="q-beverage">
                                    <option>Tea</option>
                                    <option selected={true}>Coffee</option>
                                    <option>Milk</option>
                                    <option>Fruit juice</option>
                                    <option>Vegetable juice</option>
                                    <option>Protein shake</option>
                                    <option>Cola</option>
                                </Select>
                                <p className="doc-small-text" style={{textAlign: 'center'}}>
                                    Select with pre-selected option
                                </p>
                            </Spacing>
                        </div>
                    </div>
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
</Select>);

<Select
    id="select-fruit"
    label="What is your preferred fruit?"
    name="q-fruit"
    placeholderText="Choose a fruit"
>
    <option>Apples</option>
    <option>Bananas</option>
    <option>Oranges</option>
</Select>

<Select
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
</Select>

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
};

export {SelectExamples};

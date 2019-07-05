import React from 'react';
import {InputSelect} from '@cmds/input-select';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const InputSelectExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Default Input select</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input select with error</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Disabled Input select</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing type="children">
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
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input select with button</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<InputSelect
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
</InputSelect>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {InputSelectExamples};

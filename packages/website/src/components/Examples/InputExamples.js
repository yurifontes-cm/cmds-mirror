import React from 'react';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {SearchIcon} from '@cmds/icon';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const InputExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="base">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                id="input-default"
                                label="First name"
                                required={true}
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Default input</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                id="input-focus"
                                isFocused={true}
                                label="Please type your name"
                                required={true}
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with focus</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                id="input-placeholder"
                                label="Last name"
                                placeholder="Smith"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with placeholder</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                hideLabel={true}
                                id="input-icon"
                                label="Search"
                                placeholder="Search the site"
                                icon={<SearchIcon size="16" />}
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with icon and hidden label</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                id="clickable-icon-right"
                                placeholder="Search"
                                label="Search campaign drafts"
                                icon={<SearchIcon size="16" />}
                                iconPosition="right"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with icon positioned on right</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                id="input-required"
                                label="Your alias"
                                required={true}
                                showRequiredStar={true}
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Required input</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                errorMessage="Uh oh! Spaghettio"
                                id="input-error"
                                isInvalid={true}
                                label="Middle name"
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with error</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                id="input-select-connectright"
                                label="Your full name"
                                required={true}
                                showRequiredStar={true}
                                connectRight={
                                    <Select
                                        defaultValue=""
                                        hideLabel={true}
                                        id="name-suffix"
                                        placeholderText="Choose name suffix..."
                                    >
                                        <option>esq.</option>
                                        <option>B.A.</option>
                                        <option>B.A., Hons.</option>
                                        <option>M.A.</option>
                                        <option>M.Sc.</option>
                                        <option>M.Eng</option>
                                        <option>M.D.</option>
                                        <option>Ph.D.</option>
                                        <option>D.Phil.</option>
                                    </Select>
                                }
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with select</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input id="input-connectright" label="Amount"
                                connectRight={<Button>Calculate</Button>}
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with button</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
                                id="input-error-connectright"
                                isInvalid={true}
                                label="Amount"
                                connectRight={<Button>Calculate</Button>}
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with button and error</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Input
                                description="This is description text to help clarify"
                                id="input-default"
                                label="First name"
                                required
                            />
                            <p className="doc-small-text" style={{textAlign: 'center'}}>Input with description</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Input
    id="input-default"
    label="First name"
    required={true}
/>

<Input
    id="input-focus"
    isFocused={true}
    label="Please type your name"
    required={true}
/>

<Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
/>

<Input
    hideLabel={true}
    id="input-icon"
    label="Search"
    placeholder="Search the site"
    icon={<SearchIcon size="16" />}
/>

<Input
    id="clickable-icon-right"
    placeholder="Search"
    label="Search campaign drafts"
    icon={<SearchIcon size="16" />}
    iconPosition="right"
/>

<Input
    id="input-required"
    label="Your alias"
    required={true}
    showRequiredStar={true}
/>

<Input
    errorMessage="Uh oh! Spaghettio"
    id="input-error"
    isInvalid={true}
    label="Middle name"
/>

<Input
    id="input-connectright"
    label="Amount"
    connectRight={
        <Button>Calculate</Button>
    }
/>

<Input
    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
    id="input-error-connectright"
    isInvalid={true}
    label="Amount"
    connectRight={
        <Button>Calculate</Button>
    }
/>

<Input
    description="This is description text to help clarify"
    id="input-default"
    label="First name"
    required
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {InputExamples};

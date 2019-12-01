import React from 'react';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {SearchIcon} from '@cmds/icon';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const InputExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="large">
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Default</h3>
                <Input
                    id="input-default"
                    label="First name"
                    required={true}
                />
                <Codeblock>
{`<Input
    id="input-default"
    label="First name"
    required={true}
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Focused</h3>
                <Input
                    id="input-focus"
                    isFocused={true}
                    label="Please type your name"
                    required={true}
                />
                <Codeblock>
{`<Input
    id="input-focus"
    isFocused={true}
    label="Please type your name"
    required={true}
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With placeholder</h3>
                <Input
                    id="input-placeholder"
                    label="Last name"
                    placeholder="Smith"
                />
                <Codeblock>
{`<Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With icon and hidden label</h3>
                <Input
                    hideLabel={true}
                    id="input-icon"
                    label="Search"
                    placeholder="Search the site"
                    icon={<SearchIcon size="16" />}
                />
                <Codeblock>
{`<Input
    hideLabel={true}
    id="input-icon"
    label="Search"
    placeholder="Search the site"
    icon={<SearchIcon size="16" />}
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With icon on right</h3>
                <Input
                    id="clickable-icon-right"
                    placeholder="Search"
                    label="Search campaign drafts"
                    icon={<SearchIcon size="16" />}
                    iconPosition="right"
                />
                <Codeblock>
{`<Input
    id="clickable-icon-right"
    placeholder="Search"
    label="Search campaign drafts"
    icon={<SearchIcon size="16" />}
    iconPosition="right"
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Required input</h3>
                <Input
                    id="input-required"
                    label="Your alias"
                    required={true}
                    showRequiredStar={true}
                />
                <Codeblock>
{`<Input
    id="input-required"
    label="Your alias"
    required={true}
    showRequiredStar={true}
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With error</h3>
                <Input
                    errorMessage="Uh oh! Spaghettio"
                    id="input-error"
                    isInvalid={true}
                    label="Middle name"
                />
                <Codeblock>
{`<Input
    errorMessage="Uh oh! Spaghettio"
    id="input-error"
    isInvalid={true}
    label="Middle name"
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With Select</h3>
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
                <Codeblock>
{`<Input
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
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With Button</h3>
                <Input id="input-connectright" label="Amount"
                    connectRight={<Button>Calculate</Button>}
                />
                <Codeblock>
{`<Input
    id="input-connectright"
    label="Amount"
    connectRight={
        <Button>Calculate</Button>
    }
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With Button and error</h3>
                <Input
                    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
                    id="input-error-connectright"
                    isInvalid={true}
                    label="Amount"
                    connectRight={<Button>Calculate</Button>}
                />
                <Codeblock>
{`<Input
    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
    id="input-error-connectright"
    isInvalid={true}
    label="Amount"
    connectRight={
        <Button>Calculate</Button>
    }
/>`}
                </Codeblock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With description</h3>
                <Input
                    description="This is description text to help clarify"
                    id="input-default"
                    label="First name"
                    required
                />
                <Codeblock>
{`<Input
    description="This is description text to help clarify"
    id="input-default"
    label="First name"
    required
/>`}
                </Codeblock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {InputExamples};

import React from 'react';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {SearchIcon} from '@cmds/icon';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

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
                <CodeBlock>
{`<Input
    id="input-default"
    label="First name"
    required={true}
/>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Focused</h3>
                <Input
                    id="input-focus"
                    isFocused={true}
                    label="Please type your name"
                    required={true}
                />
                <CodeBlock>
{`<Input
    id="input-focus"
    isFocused={true}
    label="Please type your name"
    required={true}
/>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With placeholder</h3>
                <Input
                    id="input-placeholder"
                    label="Last name"
                    placeholder="Smith"
                />
                <CodeBlock>
{`<Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
/>`}
                </CodeBlock>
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
                <CodeBlock>
{`<Input
    hideLabel={true}
    id="input-icon"
    label="Search"
    placeholder="Search the site"
    icon={<SearchIcon size="16" />}
/>`}
                </CodeBlock>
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
                <CodeBlock>
{`<Input
    id="clickable-icon-right"
    placeholder="Search"
    label="Search campaign drafts"
    icon={<SearchIcon size="16" />}
    iconPosition="right"
/>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Required input</h3>
                <Input
                    id="input-required"
                    label="Your alias"
                    required={true}
                    showRequiredStar={true}
                />
                <CodeBlock>
{`<Input
    id="input-required"
    label="Your alias"
    required={true}
    showRequiredStar={true}
/>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With error</h3>
                <Input
                    errorMessage="Uh oh! Spaghettio"
                    id="input-error"
                    isInvalid={true}
                    label="Middle name"
                />
                <CodeBlock>
{`<Input
    errorMessage="Uh oh! Spaghettio"
    id="input-error"
    isInvalid={true}
    label="Middle name"
/>`}
                </CodeBlock>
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
                <CodeBlock>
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
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With Button</h3>
                <Input id="input-connectright" label="Amount"
                    connectRight={<Button>Calculate</Button>}
                />
                <CodeBlock>
{`<Input
    id="input-connectright"
    label="Amount"
    connectRight={
        <Button>Calculate</Button>
    }
/>`}
                </CodeBlock>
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
                <CodeBlock>
{`<Input
    errorMessage="Ruh oh what if it’s a really long error message doop de wop doop la de da everybody wants to rule the world also give me your phone number"
    id="input-error-connectright"
    isInvalid={true}
    label="Amount"
    connectRight={
        <Button>Calculate</Button>
    }
/>`}
                </CodeBlock>
            </Spacing>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">With description</h3>
                <Input
                    description="This is description text to help clarify"
                    id="input-default"
                    label="First name"
                    required
                />
                <CodeBlock>
{`<Input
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

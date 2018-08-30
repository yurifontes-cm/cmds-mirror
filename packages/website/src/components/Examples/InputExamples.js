import React from 'react';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {CodeBlock} from '~components/CodeBlock';

const InputExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    id="input-default"
    label="First name"
    required
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input id="input-default"
                    label="First name"
                    required={true} />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="focus"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with focus</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="focus">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    id="input-focus"
    isFocused={true}
    label="Nickname"
    required
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input id="input-focus"
                    isFocused={true}
                    label="Please type your name"
                    required={true} />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="placeholder"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with placeholder</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="placeholder">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    id="input-placeholder"
    label="Last name"
    placeholder="Smith"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input id="input-placeholder"
                    label="Last name"
                    placeholder="Smith" />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="required"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with required property</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="required">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    id="input-required"
    label="Your alias"
    required={true}
    showRequiredStar={true}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input id="input-required"
                    label="Your alias"
                    required={true}
                    showRequiredStar={true} />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="error"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with error</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="error">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    errorMessage="Uh oh! Spaghettio"
    id="input-error"
    isInvalid={true}
    label="Middle name"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input errorMessage="Uh oh! Spaghettio"
                    id="input-error"
                    isInvalid={true}
                    label="Middle name" />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="button"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with button</h3>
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
    <Input
        id="input-required"
        label="Your alias"
        required={true}
        showRequiredStar={true}
    />
    <Button>Search</Button>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid">
                    <Input id="input-required"
                        label="Your alias"
                        required={true}
                        showRequiredStar={true} />
                    <Button>Search</Button>
                </div>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="description"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Description text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="description">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Input
    description="This is description text to help clarify"
    id="input-default"
    label="First name"
    required
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Input description="This is description text to help clarify"
                    id="input-default"
                    label="First name"
                    required={true} />
            </div>
        </div>
    </React.Fragment>
);

export {InputExamples};

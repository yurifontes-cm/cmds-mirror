import React from 'react';
import {Checkbox} from '../../checkbox/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

import '../src/Checkbox.scss';

const CheckboxExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    id="book-copy"
    label="Please send me a copy of the book"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    id="book-copy"
                    label="Please send me a copy of the book"
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="disabled" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Disabled</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="disabled">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    disabled={true}
    id="disabled"
    label="Disabled checkbox"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    disabled={true}
                    id="disabled"
                    label="Disabled checkbox"
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pre-checked" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Pre-checked</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pre-checked">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    defaultChecked={true}
    id="checked"
    label="Pre-checked checkbox"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    defaultChecked={true}
                    id="checked"
                    label="Pre-checked checkbox"
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="disabled-checked" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Disabled and checked</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="disabled-checked">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    checked={true}
    disabled={true}
    id="checked"
    label="Bring me tacos"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    checked={true}
                    disabled={true}
                    id="checked"
                    label="Bring me tacos"
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="invalid" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Invalid with error message</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="invalid">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    errorMessage="Sorry, but that is not a valid move in Chess"
    id="invalid"
    isInvalid={true}
    label="You cannot do that"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    errorMessage="Sorry, but that is not a valid move in Chess"
                    id="invalid"
                    isInvalid={true}
                    label="You cannot do that"
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="description" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With description</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="description">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="description"
    label="Chocolate"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    description="A hauntingly beautiful flavour that will melt in your mouth"
                    id="description"
                    label="Chocolate"
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="required" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Required</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="required">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="description"
    label="Chocolate"
    required={true}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    description="A hauntingly beautiful flavour that will melt in your mouth"
                    id="description"
                    label="Chocolate"
                    required={true}
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="required-star" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">required: false, but requiredStar: true</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="required-star">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Checkbox
    description="A hauntingly beautiful flavour that will melt in your mouth"
    id="description"
    label="Chocolate"
    required={false}
    requiredStar={true}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Checkbox
                    description="A hauntingly beautiful flavour that will melt in your mouth"
                    id="description"
                    label="Chocolate"
                    required={false}
                    requiredStar={true}
                />
            </div>
        </div>

    </React.Fragment>
);

export {CheckboxExamples};

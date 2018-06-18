import React from 'react';
import {Textarea} from '@cmds/textarea';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const TextareaExamples = () => (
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
                        {`<Textarea
    id="textarea-standard"
    label="Describe your ideal component"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea id="textarea-standard"
                    label="Describe your ideal component" />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="autofocus"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with autofocus</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="autofocus">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Textarea
    isFocused={true}
    id="textarea-autofocus"
    label="Focus on the fox"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea id="textarea-autofocus"
                    isFocused={true}
                    label="Focus on the fox" />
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
                        {`<Textarea
    id="textarea-placeholder"
    label="What would you like for breakfast?"
    placeholder="Eggs, spinach, omelette!"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea id="textarea-placeholder"
                    label="What would you like for breakfast?"
                    placeholder="Eggs, spinach, omelette!" />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pre-filled"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with pre-filled text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pre-filled">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Textarea
    id="textarea-pre-filled"
    label="What would you like for breakfast?"
/>
    I want all the food! 🍣🍕🌮🍔🍜🥞
</Textarea>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea id="textarea-pre-filled"
                    label="What would you like for breakfast?">
                    I want all the food! 🍣🍕🌮🍔🍜🥞
                </Textarea>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="placeholder-pre-filled"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with placeholder and pre-filled text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="placeholder-pre-filled">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Textarea
    id="textarea-placeholder-pre-filled"
    label="What would you like for breakfast?"
    placeholder="Wait are you sure you don’t want any food? 😉"
/>
    I want all the food!

    Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
</Textarea>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea
                    id="textarea-placeholder-pre-filled"
                    label="What would you like for breakfast?"
                    placeholder="Wait are you sure you don’t want any food? 😉"
                >
                    {`I want all the food!

Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
                </Textarea>
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="description"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with description</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="description">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Textarea
    description="Describe your ideal component in CMDS. Include details about functionality"
    id="textarea-description"
    label="Your description"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea
                    description="Describe your ideal component in CMDS. Include details about functionality"
                    id="textarea-description"
                    label="Your description"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="hidden-label"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with hidden label</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="hidden-label">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Textarea
    hideLabel={true}
    id="textarea-hidden-label"
    label="Describe your ideal component"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea hideLabel={true}
                    id="textarea-hidden-label"
                    label="Describe your ideal component" />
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
                        {`<Textarea
    id="textarea-required"
    label="Tell us in 50 words or less why CMDS is important"
    required={true}
    showRequiredStar={true}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea
                    id="textarea-required"
                    label="Tell us in 50 words or less why CMDS is important"
                    required={true}
                    showRequiredStar={true}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="error-message"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Standard with error message</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="error-message">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Textarea
    errorMessage="Sorry, you need a better description"
    id="textarea-error-message"
    isInvalid={true}
    label="Describe your ideal component"
    required={true}
    showRequiredStar={true}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc doc--no-style">
                <Textarea
                    errorMessage="Sorry, you need a better description"
                    id="textarea-error-message"
                    isInvalid={true}
                    label="Describe your ideal component"
                    required={true}
                    showRequiredStar={true}
                />
            </div>
        </div>
    </React.Fragment>
);

export {TextareaExamples};

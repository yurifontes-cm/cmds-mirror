import React from 'react';
import {Textarea} from '@cmds/textarea';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';
/* eslint-disable max-len */
const TextareaExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="large">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                id="textarea-default"
                                label="Describe your ideal component"
                            />
                            <p className="doc-small-text">Default Textarea</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                isFocused={true}
                                id="textarea-autofocus"
                                label="Focus on the fox"
                            />
                            <p className="doc-small-text">Textarea with focus</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                id="textarea-placeholder"
                                label="What would you like for breakfast?"
                                placeholder="Eggs, spinach, omelette!"
                            />
                            <p className="doc-small-text">Textarea with placeholder</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                id="textarea-pre-filled"
                                label="What would you like for breakfast?"
                            >
                                I want all the food! 🍣🍕🌮🍔🍜🥞
                            </Textarea>
                            <p className="doc-small-text">Pre-filled Textarea</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                id="textarea-placeholder-pre-filled"
                                label="What would you like for breakfast?"
                                placeholder="Wait are you sure you don’t want any food? 😉"
                            >
                                {`I want all the food!

Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
                            </Textarea>
                            <p className="doc-small-text">Textarea with placeholder and pre-filled text</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                description="Describe your ideal component in CMDS. Include details about functionality"
                                id="textarea-description"
                                label="Your description"
                            />
                            <p className="doc-small-text">Textarea with description</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                id="textarea-required"
                                label="Tell us in 50 words or less why CMDS is important"
                                required={true}
                                showRequiredStar={true}
                            />
                            <p className="doc-small-text">Required Textarea</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                hideLabel={true}
                                id="textarea-hidden-label"
                                label="Describe your ideal component"
                            />
                            <p className="doc-small-text">Textarea with hidden label</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Textarea
                                errorMessage="Sorry, you need a better description"
                                id="textarea-error-message"
                                isInvalid={true}
                                label="Describe your ideal component"
                                required={true}
                                showRequiredStar={true}
                            />
                            <p className="doc-small-text">Textarea with error</p>
                        </Spacing>
                    </div>
                </div>
                <CodeBlock>
{`<Textarea
    id="textarea-default"
    label="Describe your ideal component"
/>

<Textarea
    isFocused={true}
    id="textarea-autofocus"
    label="Focus on the fox"
/>

<Textarea
    id="textarea-placeholder"
    label="What would you like for breakfast?"
    placeholder="Eggs, spinach, omelette!"
/>

<Textarea
    id="textarea-pre-filled"
    label="What would you like for breakfast?"
>
    I want all the food! 🍣🍕🌮🍔🍜🥞
</Textarea>

<Textarea
    id="textarea-placeholder-pre-filled"
    label="What would you like for breakfast?"
    placeholder="Wait are you sure you don’t want any food? 😉"
>
I want all the food!

Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
</Textarea>

<Textarea
    description="Describe your ideal component in CMDS. Include details about functionality"
    id="textarea-description"
    label="Your description"
/>

<Textarea
    id="textarea-required"
    label="Tell us in 50 words or less why CMDS is important"
    required={true}
    showRequiredStar={true}
/>

<Textarea
    hideLabel={true}
    id="textarea-hidden-label"
    label="Describe your ideal component"
/>

<Textarea
    errorMessage="Sorry, you need a better description"
    id="textarea-error-message"
    isInvalid={true}
    label="Describe your ideal component"
    required={true}
    showRequiredStar={true}
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TextareaExamples};

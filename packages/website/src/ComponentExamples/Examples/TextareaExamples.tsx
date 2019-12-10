import React from 'react';
import {Textarea} from '@cmds/textarea';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';
/* eslint-disable max-len */
const TextareaExamples = () => (
    <Spacing childrenSize="large">
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default</h3>
            <Textarea
                id="textarea-default"
                label="Describe your ideal component"
            />
            <Codeblock>
{`<Textarea
    id="textarea-default"
    label="Describe your ideal component"
/>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Focused</h3>
            <Textarea
                isFocused={true}
                id="textarea-autofocus"
                label="Focus on the fox"
            />
            <Codeblock>
{`<Textarea
    isFocused={true}
    id="textarea-autofocus"
    label="Focus on the fox"
/>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">With placeholder</h3>
            <Textarea
                id="textarea-placeholder"
                label="What would you like for breakfast?"
                placeholder="Eggs, spinach, omelette!"
            />
            <Codeblock>
{`<Textarea
    id="textarea-placeholder"
    label="What would you like for breakfast?"
    placeholder="Eggs, spinach, omelette!"
/>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Pre-filled</h3>
            <Textarea
                id="textarea-pre-filled"
                label="What would you like for breakfast?"
            >
                I want all the food! 🍣🍕🌮🍔🍜🥞
            </Textarea>
            <Codeblock>
{`<Textarea
    id="textarea-pre-filled"
    label="What would you like for breakfast?"
>
    I want all the food! 🍣🍕🌮🍔🍜🥞
</Textarea>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Pre-filled with placeholder</h3>
            <Textarea
                id="textarea-placeholder-pre-filled"
                label="What would you like for breakfast?"
                placeholder="Wait are you sure you don’t want any food? 😉"
            >
                {`I want all the food!

Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}
            </Textarea>
            <Codeblock>
{`<Textarea
    id="textarea-placeholder-pre-filled"
    label="What would you like for breakfast?"
    placeholder="Wait are you sure you don’t want any food? 😉"
>
I want all the food!

Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.
</Textarea>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">With description</h3>
            <Textarea
                description="Describe your ideal component in CMDS. Include details about functionality"
                id="textarea-description"
                label="Your description"
            />
            <Codeblock>
{`<Textarea
    description="Describe your ideal component in CMDS. Include details about functionality"
    id="textarea-description"
    label="Your description"
/>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Required</h3>
            <Textarea
                id="textarea-required"
                label="Tell us in 50 words or less why CMDS is important"
                required={true}
                showRequiredStar={true}
            />
            <Codeblock>
{`<Textarea
    id="textarea-required"
    label="Tell us in 50 words or less why CMDS is important"
    required={true}
    showRequiredStar={true}
/>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Hidden label</h3>
            <Textarea
                hideLabel={true}
                id="textarea-hidden-label"
                label="Describe your ideal component"
            />
            <Codeblock>
{`<Textarea
    hideLabel={true}
    id="textarea-hidden-label"
    label="Describe your ideal component"
/>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Error state</h3>
            <Textarea
                errorMessage="Sorry, you need a better description"
                id="textarea-error-message"
                isInvalid={true}
                label="Describe your ideal component"
                required={true}
                showRequiredStar={true}
            />
            <Codeblock>
{`<Textarea
    errorMessage="Sorry, you need a better description"
    id="textarea-error-message"
    isInvalid={true}
    label="Describe your ideal component"
    required={true}
    showRequiredStar={true}
/>`}
            </Codeblock>
        </Spacing>
    </Spacing>
);

export {TextareaExamples};

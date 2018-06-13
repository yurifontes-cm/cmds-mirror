import React from 'react';
import {Typeahead} from '@cmds/typeahead';
import {Button} from '@cmds/button';
import {CodeBlock} from '~components/CodeBlock';

const names = ['jimmy', 'bob', 'john'];
const TypeaheadExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="normal"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Normal Typeahead</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="normal"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Typeahead hideLabel={true}
    items={names}
    onChange={() => {}}
    onSelect={() => {}}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Typeahead hideLabel={true}
                    items={names}
                    onChange={() => {}}
                    onSelect={() => {}}
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="label"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Typeahead with label</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="label"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Typeahead items={names}
    label="Choose your mate"
    onChange={() => {}}
    onSelect={() => {}}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Typeahead items={names}
                    label="Choose your mate"
                    onChange={() => {}}
                    onSelect={() => {}}
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="placeholder"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Typeahead with placeholder</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="placeholder"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Typeahead hideLabel={true}
    items={names}
    placeholder="Enter some text please..."
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Typeahead hideLabel={true}
                    items={names}
                    placeholder="Enter some text please..."
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="error"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Error Typeahead</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="error"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Typeahead errorMessage="I am invalid"
    hideLabel={true}
    isInvalid={true}
    items={names}
    items={['jimmy', 'bob', 'john']}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Typeahead errorMessage="I am invalid"
                    hideLabel={true}
                    isInvalid={true}
                    items={names}
                    items={['jimmy', 'bob', 'john']}
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="disabled"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Disabled</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="disabled"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Typeahead hideLabel={true}
    isDisabled={true}
    items={names}
    items={['jimmy', 'bob', 'john']}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Typeahead hideLabel={true}
                    isDisabled={true}
                    items={names}
                    items={['jimmy', 'bob', 'john']}
                />
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="button"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With button</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="button"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Typeahead hideLabel={true}
    items={names}
    onChange={() => {}}
    onSelect={() => {}}
/>
<Button>Search</Button>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid">
                    <Typeahead hideLabel={true}
                        items={names}
                        onChange={() => {}}
                        onSelect={() => {}}
                    />
                    <Button>Search</Button>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export {TypeaheadExamples};

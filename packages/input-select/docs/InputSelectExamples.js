import React from 'react';
import {InputSelect} from '../../input-select/src';
import {Button} from '../../button/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

import '../src/InputSelect.scss';

const InputSelectExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<InputSelect defaultValue=""
            label="Hello, is it me you're looking for?"
        >
            <option>minutes</option>
            <option selected={true}
                value="hours"
            >
                hours
            </option>
            <option>days</option>
            <option>months</option>
        </InputSelect>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <InputSelect defaultValue=""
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
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="error"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Error</h3>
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
                        {`<InputSelect errorMessage="Uh oh! Spaghettio"
            id="test"
            isInvalid={true}
            label="Standard with error"
        >
            <option>is this</option>
            <option>real life</option>
            <option>is this just</option>
            <option>fantasy</option>
            <option>caught in a landslide</option>
        </InputSelect>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <InputSelect errorMessage="Uh oh! Spaghettio"
                    id="test"
                    isInvalid={true}
                    label="Standard with error"
                >
                    <option>is this</option>
                    <option>real life</option>
                    <option>is this just</option>
                    <option>fantasy</option>
                    <option>caught in a landslide</option>
                </InputSelect>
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
                            htmlFor="error"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<InputSelect disabled={true}
            label="Disabled"
            selectPlaceHolderText="Please..."
            defaultValue=""
        >
            <option>is this</option>
            <option>real life</option>
            <option>is this just</option>
            <option>fantasy</option>
            <option>caught in a landslide</option>
        </InputSelect>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <InputSelect defaultValue=""
                    disabled={true}
                    label="Disabled"
                    selectPlaceHolderText="Please..."
                >
                    <option>is this</option>
                    <option>real life</option>
                    <option>is this just</option>
                    <option>fantasy</option>
                    <option>caught in a landslide</option>
                </InputSelect>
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
                        {`<div className="cmds-grid cmds-grid--fluid">
    <InputSelect
        label="With button"
        selectPlaceHolderText="Please..."
        defaultValue=""
    >
        <option>is this</option>
        <option>real life</option>
        <option>is this just</option>
        <option>fantasy</option>
        <option>caught in a landslide</option>
    </InputSelect>
    <Button>Search</Button>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid">
                    <InputSelect
                        label="With button"
                        selectPlaceHolderText="Please..."
                        defaultValue=""
                    >
                        <option>is this</option>
                        <option>real life</option>
                        <option>is this just</option>
                        <option>fantasy</option>
                        <option>caught in a landslide</option>
                    </InputSelect>
                    <Button>Search</Button>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export {InputSelectExamples};

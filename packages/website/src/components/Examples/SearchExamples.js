import React from 'react';
import {Search} from '@cmds/search';
import {Button} from '@cmds/button';
import {CodeBlock} from '~components/CodeBlock';

const SearchExamples = () => (
    <div className="cmds-spacing--auto-large">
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
                    <CodeBlock>{'<Search label="Standard input" />'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Search label="Standard input" />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="placeholder"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Placeholder</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="placeholder"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{`<Search label="Standard with placeholder"
                    placeholder="Placeholder"
                />`}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Search label="Standard with placeholder"
                    placeholder="Placeholder"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="description"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Description</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="description"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>{'<Search description="Write in the input" label="Standard with description"/>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Search description="Write in the input"
                    label="Standard with description" />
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
                    <CodeBlock>{'<Search errorMessage="Uh oh! Spaghettio" isInvalid={true} label="Standard with error"/>'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Search errorMessage="Uh oh! Spaghettio"
                    isInvalid={true}
                    label="Standard with error" />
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
                    <CodeBlock>{'<Search disabled={true} label="Disabled" />'}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Search disabled={true}
                    label="Disabled"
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
                    <CodeBlock>{`<div className="cmds-grid cmds-grid--fluid">
    <Search label="Standard input" />
    <Button>Search</Button>
</div>`}</CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid">
                    <Search label="Standard input" />
                    <Button>Search</Button>
                </div>
            </div>
        </div>
    </div>
);

export {SearchExamples};

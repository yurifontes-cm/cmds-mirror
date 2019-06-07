import React from 'react';
import {CodeBlock} from './CodeBlock';

const CodeBlockExample = ({id, title, codeString, children}) => (
    <div>
        <div className="doc-o-container">
            <input className="c-codeblock-action"
                id={`codeblock-${id}`}
                type="checkbox" />
            <div className="cmds-grid cmds-grid--v-center">
                <div className="cmds-grid-6">
                    <h3 className="doc-h3">{title}</h3>
                </div>
                <div className="cmds-grid--split">
                    <label className="c-codeblock-trigger"
                        htmlFor={`codeblock-${id}`}>
                        <span className="c-codeblock-trigger-show">Show </span>
                        <span className="c-codeblock-trigger-hide">Hide </span> code
                    </label>
                </div>
            </div>
            <div className="c-codeblock-target">
                <CodeBlock>
                    {codeString}
                </CodeBlock>
            </div>
        </div>
        <div className="cmds-grid--doc">{children}</div>
    </div>
);

export {CodeBlockExample};


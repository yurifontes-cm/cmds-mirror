import React from 'react';
import {EditInline} from '../src/EditInline';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const DefaultEditInline = () => (
    <div>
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
                        {`<EditInline editableText="My new Segment"
    editableTextTitle="Edit"
    onSave={() => {}}
    showSaveButton={true}
    textValue="Save"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <EditInline editableText="My new Segment"
                    editableTextAssistive="Edit the heading"
                    editableTextTitle="Edit"
                    onSave={() => {}}
                    showSaveButton={true}
                    textValue="Save"
                />
            </div>
        </div>
    </div>
);

export {DefaultEditInline};

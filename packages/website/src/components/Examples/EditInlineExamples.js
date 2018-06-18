import React from 'react';
import {EditInline} from '@cmds/edit-inline';
import {CodeBlock} from '~components/CodeBlock';

const EditInlineExamples = () => (
    <div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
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

export {EditInlineExamples};

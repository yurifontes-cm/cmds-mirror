import React from 'react';
import {Toggle} from '@cmds/toggle';
import {CodeBlock} from '~components/CodeBlock';

const ToggleExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="btn-default"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="btn-default"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Toggle
  defaultChecked="true"
  title="Journey"
  inputName="journey-switch"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <form>
                    <Toggle defaultChecked="true"
                        inputName="journey-switch"
                        title="Journey"
                    />
                </form>
            </div>
        </div>
    </React.Fragment>
);

export {ToggleExamples};

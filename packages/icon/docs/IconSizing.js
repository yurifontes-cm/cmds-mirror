import React from 'react';
import {CloseCircleIcon} from '../src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const IconSizing = () => (
    <div>
        <div className="doc-o-container">
            <input type="checkbox" className="c-codeblock-action" id="icon-sizing" />
            <div className="cmds-grid cmds-grid--v-center">
                <h3 className="doc-h3">Sizing</h3>
                <div className="cmds-grid--split">
                    <label className="c-codeblock-trigger" htmlFor="icon-sizing">
                        ＜<span>⁄</span>＞
                    </label>
                </div>
            </div>
            <div className="c-codeblock-target">
                <CodeBlock>
                    {`<CloseCircleIcon size="8" />
<CloseCircleIcon size="16" />
<CloseCircleIcon size="24" />
<CloseCircleIcon size="32" />
<CloseCircleIcon size="64" />`}
                </CodeBlock>
            </div>
        </div>
        <div className="cmds-grid--doc">
            <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
                <div>
                    <div>8</div>
                    <div>
                        <CloseCircleIcon size="8" />
                    </div>
                </div>
                <div>
                    <div>16</div>
                    <div>
                        <CloseCircleIcon size="16" />
                    </div>
                </div>
                <div>
                    <div>24</div>
                    <div>
                        <CloseCircleIcon size="24" />
                    </div>
                </div>
                <div>
                    <div>32</div>
                    <div>
                        <CloseCircleIcon size="32" />
                    </div>
                </div>
                <div>
                    <div>64</div>
                    <div>
                        <CloseCircleIcon size="64" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export {IconSizing};

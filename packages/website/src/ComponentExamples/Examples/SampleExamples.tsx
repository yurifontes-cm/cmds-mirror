import React from 'react';
import {Sample} from '@cmds/Sample';
import {Codeblock} from '@cmds/codeblock';

const SampleExamples = () => (
    <React.Fragment>
        <div className="c-example">
            <div className="c-example-content cmds-spacing--auto-large">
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
                        <Codeblock>
                            {`<Sample />`}
                        </Codeblock>
                    </div>
                    <div className="cmds-grid--doc doc--no-style">
                        <Sample />
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export {SampleExamples};

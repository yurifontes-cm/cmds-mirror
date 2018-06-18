import React from 'react';
import {RangeDatePicker} from '@cmds/date-picker';
import {CodeBlock} from '~components/CodeBlock';

const RangePickerExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default range date picker</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {'<RangeDatePicker />'}
                    </CodeBlock>
                </div>
            </div>
            <div>
                <RangeDatePicker />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="set-range"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Set range date picker</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="set-range">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<RangeDatePicker displayFormat="DD MM YY"
    isOutsideRange={() => false}
    onClose={() => {}}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <RangeDatePicker
                    displayFormat="DD MM YY"
                    isOutsideRange={() => false}
                    onClose={() => {}}
                />
            </div>
        </div>
    </React.Fragment>
);

export {RangePickerExamples};

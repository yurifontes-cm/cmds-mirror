import React from 'react';
import {RangeDatePicker} from '@cmds/date-picker';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const RangePickerExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <div className="cmds-grid">
                <div className="cmds-grid-6">
                    <Spacing type="children" size="small">
                        <RangeDatePicker />
                        <p className="doc-small-text">Default range</p>
                    </Spacing>
                </div>
                <div className="cmds-grid-6">
                    <Spacing type="children" size="small">
                        <RangeDatePicker
                            displayFormat="DD MM YY"
                            isOutsideRange={() => false}
                            onClose={() => {}}
                        />
                        <p className="doc-small-text">Set range</p>
                    </Spacing>
                </div>
            </div>
            <CodeBlock>
{`<RangeDatePicker />

<RangeDatePicker
    displayFormat="DD MM YY"
    isOutsideRange={() => false}
    onClose={() => {}}
/>`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {RangePickerExamples};

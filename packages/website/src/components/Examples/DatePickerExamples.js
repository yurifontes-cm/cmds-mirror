import React from 'react';
import {RangeDatePicker} from '@cmds/date-picker';
import {CodeBlockExample} from '~components/CodeBlock';

const RangePickerExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<RangeDatePicker />`}
            id="datepicker-default"
            title="Default range date picker"
        >
            <RangeDatePicker />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<RangeDatePicker displayFormat="DD MM YY"
    isOutsideRange={() => false}
    onClose={() => {}}
/>`}
            id="datepicker-set-range"
            title="Set range date picker"
        >
            <RangeDatePicker
                displayFormat="DD MM YY"
                isOutsideRange={() => false}
                onClose={() => {}}
            />
        </CodeBlockExample>
    </React.Fragment>
);

export {RangePickerExamples};

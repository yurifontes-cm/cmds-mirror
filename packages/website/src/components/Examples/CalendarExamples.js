import React from 'react';
import { Calendar } from '@cmds/calendar';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const CalendarExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <Calendar />
            <Codeblock>
                {`<Calendar />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { CalendarExamples };

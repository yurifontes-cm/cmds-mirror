import React from 'react';
import { FormLabel } from '@cmds/form-label';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const FormLabelExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <FormLabel />
            <Codeblock>
                {`<FormLabel />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { FormLabelExamples };

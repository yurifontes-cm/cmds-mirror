import React from 'react';
import {FormHint} from '@cmds/form-hint';
import {CodeBlockExample} from '~components/CodeBlock';

const FormHintExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<FormHint 
    errorMessage="noooo"
    isInvalid={true}
/>`}
            id="error"
            title="Error style"
        >
            <FormHint errorMessage="noooo"
                isInvalid={true} />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<FormHint 
description="this would be under an input" />`}
            id="description"
            title="Description"
        >
            <FormHint description="this would be under an input" />
        </CodeBlockExample>
    </React.Fragment>
);

export {FormHintExamples};

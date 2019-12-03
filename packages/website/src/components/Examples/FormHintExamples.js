import React from 'react';
import {FormHint} from '@cmds/form-hint';
import {Codeblock} from '@cmds/codeblock';

const FormHintExamples = () => (
    <React.Fragment>
        <FormHint
            errorMessage="noooo"
            id="error"
            isInvalid={true}
        />
        <Codeblock>
{`<FormHint
    errorMessage="noooo"
    id="error"
    isInvalid={true}
/>`}
        </Codeblock>
        <FormHint
            description="this would be under an input"
            id="hint"
        />
        <Codeblock>
{`<FormHint
    description="this would be under an input"
    id="hint"
/>`}
        </Codeblock>
    </React.Fragment>
);

export {FormHintExamples};

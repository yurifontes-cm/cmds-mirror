import React from 'react';
import { {{PascalName}} } from '@cmds/{{KebabName}}';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const {{Name}}Examples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <{{Name}} />
            <Codeblock>
                {`<{{Name}} />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { {{Name}}Examples };

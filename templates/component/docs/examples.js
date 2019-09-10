import React from 'react';
import { {{PascalName}} } from '@cmds/{{KebabName}}';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const {{Name}}Examples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <{{Name}} />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>
            {`<{{Name}} />`}
        </CodeBlock>
    </React.Fragment>
);

export { {{Name}}Examples };

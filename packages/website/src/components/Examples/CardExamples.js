import React from 'react';
import { Card } from '@cmds/card';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const CardExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <Card />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>
            {`<Card />`}
        </CodeBlock>
    </React.Fragment>
);

export { CardExamples };

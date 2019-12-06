import React from 'react';
import { CardLayout } from '@cmds/card-layout';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const CardLayoutExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <CardLayout />
            <p className="doc-small-text">Default example</p>
        </Spacing>
        <CodeBlock>
            {`<CardLayout />`}
        </CodeBlock>
    </React.Fragment>
);

export { CardLayoutExamples };

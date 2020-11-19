import React from 'react';
import { DrinksMenu } from '@cmds/drinks-menu';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const DrinksMenuExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <DrinksMenu />
            <Codeblock>
                {`<DrinksMenu />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { DrinksMenuExamples };

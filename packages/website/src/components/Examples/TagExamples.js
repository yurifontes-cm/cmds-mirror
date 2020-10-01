import React from 'react';
import { Tag } from '@cmds/tag';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const TagExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <Tag />
            <Codeblock>
                {`<Tag />`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export { TagExamples };

import React from 'react';
import {Codeblock} from '@cmds/codeblock';

const CodeblockPreview = () => (
    <Codeblock language="html">{`<Spacing outsideSize="xx-large">
    <Spacing childrenSize="base">
        <h1 className="doc-h1">Layering</h1>
        <p className="doc-shortdesc">
            The layering values are used to update stacking order if elements need to be visible on top of other elements.
        </p>
    </Spacing>
</Spacing>`}
    </Codeblock>
);

export {CodeblockPreview};

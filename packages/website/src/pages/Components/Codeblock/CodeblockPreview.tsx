import React, {useEffect, useState} from 'react';
import {Codeblock} from '@cmds/codeblock';

const CodeblockPreview = () => (
    <Codeblock language="html">
        {`<Spacing below="xx-large">
    <Spacing between="base">
        <h1 className="doc-h1">Layering</h1>
        <p className="doc-shortdesc">
            The layering values are used to update stacking order if elements need to be visible on top of other elements.
        </p>
    </Spacing>
</Spacing>`}
    </Codeblock>
);

export {CodeblockPreview};

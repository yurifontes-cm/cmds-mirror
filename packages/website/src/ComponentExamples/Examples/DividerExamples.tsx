import React from 'react';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const DividerExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="base">
            Below this is a divider with base spacing. If spacing is not specified, there will be no spacing.
            <Divider spacing="base" />
            Above this is a divider.
        </Spacing>
        <Spacing insideVerticalSize="base">
            Below this is a divider with no spacing.
            <Divider spacing="none" />
            Above this is a divider.
        </Spacing>
        <Codeblock>
{`<Divider spacing="base" />

<Divider spacing="none" />`}
        </Codeblock>
    </React.Fragment>
);

export {DividerExamples};

import React from 'react';
import {Spacing} from '@cmds/spacing';

const TooltipGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>Tooltip content should be brief (about one sentence), and should generally only contain text. Interactive content such as links or buttons should be avoided in most cases, unless the Tooltip is always visible.</p>
            <p>Avoid using a new line to insert the component, as this will remove the surrounding whitespace.</p>
        </Spacing>
    );
};

export {TooltipGuidelines};
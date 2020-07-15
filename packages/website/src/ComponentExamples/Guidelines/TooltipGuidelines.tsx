import React from 'react';
import {Spacing} from '@cmds/spacing';

const TooltipGuidelines = (data) => {
    return (
        <Spacing between="base">
            <p>The Tooltip component handles the positioning and behaviour of the tooltip. If you would like full control over the positioning and behaviour and only want the UI of the tooltip, import <code>TooltipPopover</code> instead.</p>
            <p>Tooltip content should be brief (about one sentence), and should generally only contain text. Interactive content such as links or buttons should be avoided in most cases, unless the Tooltip is always visible.</p>
            <p>Avoid using a new line to insert the component, as this will remove the surrounding whitespace.</p>
        </Spacing>
    );
};

export {TooltipGuidelines};
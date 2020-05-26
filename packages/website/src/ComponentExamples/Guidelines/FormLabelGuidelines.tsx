import React from 'react';
import {Spacing} from '@cmds/spacing';

const FormLabelGuidelines = (data) => {
    return (
        <Spacing between="base">
            <p>
                The primary button is the primary call to action on any given page. There can only be one primary button
                on a page at a time.
            </p>
            <p>
                Multiple versions of the secondary button can appear on a page, but it's generally not recommended to
                have them sitting next to each other.
            </p>
        </Spacing>
    );
};

export {FormLabelGuidelines};

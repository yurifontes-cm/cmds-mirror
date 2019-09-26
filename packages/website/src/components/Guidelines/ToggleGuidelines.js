import React from 'react';
import {Spacing} from '@cmds/spacing';

const ToggleGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>The Toggle is a control that switches instantaneously between two states. It should be clearly and succinctly labelled, and can form part of an interface that provides more context for its purpose. For options that are part of a form flow and are associated with submitted data, use <a href="/#/choice/">Choice</a> instead.</p>
        </Spacing>
    );
};

export {ToggleGuidelines};
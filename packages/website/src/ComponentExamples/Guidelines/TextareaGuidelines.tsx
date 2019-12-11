import React from 'react';
import {Spacing} from '@cmds/spacing';

const TextareaGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>An Textarea should be used where a user enters multi-line text content. As a Textarea is a form element, it must be part of a <code>&lt;form&gt;</code>. It must always have a label, but it can be hidden.</p>
            <p>For a single-line input, use <a href="/#/input/">Input</a> instead.</p>
            <h3 className="doc-h3">Placeholders</h3>
            <p>Placeholders are only a hint for what can be entered into an Textarea. Do not add crucial information into the placeholder, as the placeholder text will disappear after the user begins entering data.</p>
        </Spacing>
    );
};

export {TextareaGuidelines};
import React from 'react';
import {Spacing} from '@cmds/spacing';

const InputGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>An Input should be used where a user enters text content. As an Input is a form element, it must be part of a <code>&lt;form&gt;</code>. It must always have a label, but it can be hidden.</p>
            <p>For a multi-line input, use <a href="/#/textarea/">Textarea</a> instead.</p>
            <p>An Input can have an icon inside of it, which always appears on the left. This icon can be an icon Button.</p>
            <p>If required, an Input can have a <a href="/#/button/">Button</a> or <a href="/#/select/">Select</a> to the right of it.</p>
            <h3 className="doc-h3">Autofocus</h3>
            <p>Consider that focus should only be set <strong>once</strong> in a document. The resulting behaviour is that on load, the page will automatically take the user to the element with focus without prior notification.</p>
            <h3 className="doc-h3">Placeholders</h3>
            <p>Placeholders are only a hint for what can be entered into an Input. Do not add crucial information into the placeholder, as the placeholder text will disappear after the user begins entering data.</p>
        </Spacing>
    );
};

export {InputGuidelines};
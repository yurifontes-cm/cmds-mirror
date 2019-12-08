import React from 'react';
import {Spacing} from '@cmds/spacing';

const SelectGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>A Select should only be used in a <code>&lt;form&gt;</code> where users select an option from a list and data is being submitted via the Select. The Select must always have a label, but it can be hidden.</p>
            <p>Similar items in a Select can be grouped with the <code>&lt;optgroup&gt;</code> element.</p>
            <p>If required, a Select can have a <a href="/#/button/">Button</a> to the right of it.</p>
            <p>For a list of options that can be filtered by typing text into an input, <a href="/#/button/">Typeahead</a> instead.</p>
            <h3 className="doc-h3">Placeholders</h3>
            <p>When using <code>placeholderText</code>, you also need to apply an empty value attribute: <code>value=""</code>.</p>
        </Spacing>
    );
};

export {SelectGuidelines};
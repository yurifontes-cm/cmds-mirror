import React from 'react';
import {Spacing} from '@cmds/spacing';

const ChoiceGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>As the Choice component constitutes a form element, it must be part of a <code>&lt;form&gt;</code>. The label forms part of the hit area for selecting the Choice.</p>
            <p>The radio type allows a single choice from a group of options. The checkbox type allows multiple options to be selected. For actions that are instantaneously applied, use <a href="/#/toggle">Toggle</a> instead.</p>
            <p>The indeterminate checkbox state comes into effect when a group of Choices contains both selected and unselected Choices.</p>
            <p>A radio type Choice should never exist on its own. There should be multiple options. However, a checkbox type Choice can exist on its own.</p>
            <p>In the panel appearance, a <code>label</code> will always resemble a heading, unless a <code>heading</code> is specified, in which case the label will show as smaller text beneath the heading.</p>
            <p>The list appearance is only available for the checkbox type. Do not use it for the radio type.</p>
        </Spacing>
    );
};

export {ChoiceGuidelines};
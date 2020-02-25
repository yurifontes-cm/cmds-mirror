import React from 'react';
import {Spacing} from '@cmds/spacing';

const SpacingGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its children. All size properties come with the same set of values.</p>
            <p>Multiple Spacing properties can be used on a single <code>&lt;Spacing&gt;</code> component. The component can also be nested as many times as required.</p>
            <p>The nine properties are as follows:</p>
            <ul>
                <li><code>vertical</code></li>
                <li><code>horizontal</code></li>
                <li><code>inside</code></li>
                <li><code>below</code></li>
                <li><code>childrenSize</code></li>
                <li><code>top</code></li>
                <li><code>right</code></li>
                <li><code>bottom</code></li>
                <li><code>left</code></li>
            </ul>
            <p>In the case of conflicting properties, the most specific property always wins. e.g <code>top</code> beats <code>vertical</code> which beats <code>inside</code>.</p>
            <p>Each of the properties comes with the following values for size:</p>
            <ul>
                <li><code>tiny</code> (8px)</li>
                <li><code>small</code> (16px)</li>
                <li><code>base</code> (24px)</li>
                <li><code>medium</code> (32px)</li>
                <li><code>large</code> (48px)</li>
                <li><code>x-large</code> (64px)</li>
                <li><code>xx-large</code> (96px)</li>
                <li><code>none</code></li>
            </ul>
        </Spacing>
    );
};

export {SpacingGuidelines};
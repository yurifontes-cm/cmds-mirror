import React from 'react';
import classNames from 'classnames';
import {globalComponentExamples} from './GlobalComponents';
import {staticExamples} from './StaticPreview';

const controls = [
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        theme: 'theme-none',
    },
};


const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div
            className={classNames({
            [`c-preview-${exampleState.theme}-theme`]: exampleState.theme,
        })}>
            <div className="c-preview-link-button-wrapper">
                <div className="cmds-g-layout-grouping">
                    <button className="cmds-g-link-button">Click, button that looks like a link</button>
                    <button className="cmds-g-link-button" disabled>Do not click me I am disabled</button>
                    <a href="#">an actual a href link</a>
                </div>
            </div>
            <div className="c-preview-typography-wrapper">
                <h2 className="cmds-typography-title-xl">The quick brown fox title-xl</h2>
                <h2 className="cmds-typography-title-1">Jumps over the very title-1</h2>
                <h2 className="cmds-typography-title-2">Lazy, lazy dog title-2</h2>
                <h3 className="cmds-typography-subtitle">Because how dare it be so lazy (subtitle)</h3>
                <p className="cmds-typography-body">As not to move even an inch when the fox (body)</p>
                <p className="cmds-typography-small">Jumps so quickly over it (small)</p>
                <p className="cmds-typography-mini">What a travesty (mini)</p>
                <p><code className="cmds-typography-code">Oh dear.png</code></p>
                <p className="cmds-heading-supplementary">Did you know this is cmds-heading-supplementary 14px</p>
            </div>
        </div>
    );
};

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...globalComponentExamples,
    ...staticExamples,
];

export {examples};

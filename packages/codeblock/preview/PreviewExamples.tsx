import React, { Component } from 'react';
import {Codeblock} from '../src';

const exampleHtml = `<div class="cmds-spacing--inside-vertical-none cmds-spacing--inside-horizontal-none cmds-spacing--outside-xx-large">
    <div class="cmds-spacing--inside-vertical-none cmds-spacing--inside-horizontal-none cmds-spacing--children-base">
        <div class="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
            <div class="cmds-grid__item">
                <h1 class="doc-h1">Grid</h1>
            </div>
            <div class="cmds-grid__item cmds-grid--split"><a class="c-feedback__link" href="https://docs.google.com/forms/d/e/1FAIpQLSf9N9Opqwv6ieJSYcXhvsbJ4xCZy7OK5Lp1APQD-wCNKAnOvQ/viewform?usp=pp_url&amp;entry.1770545153=Grid">Give feedback</a></div>
        </div>
        <p class="doc-shortdesc">The CMDS grid system is used to lay out UI on a page or on parts of a page. It is based on a 12-column grid, but there is also an option for a fluid grid. Different sized gutters can be applied on both the horizontal and vertical axis.</p>
    </div>
</div>
<div class="doc-description">
    <p>By default the grid columns are of fixed size (i.e. columns set to pixel values). <code>cmds-grid-&lt;number&gt;</code> is assigned to each grid item, where the number represents a fraction of the 12-column grid.</p>
    <p>When not using all of the available space, <code>cmds-grid--split</code> will push the content to the opposite end of the x-axis, leaving a gap and “splitting” the grid.</p>
    <p>Nested grids can be created by adding a new grid directly inside of a grid item.</p>
</div>
`

const exampleCss = `pre[class*="language-"]::-moz-selection, pre[class*="language-"] ::-moz-selection,
code[class*="language-"]::-moz-selection, code[class*="language-"] ::-moz-selection {
    background: #C1DEF1;
}

pre[class*="language-"]::selection, pre[class*="language-"] ::selection,
code[class*="language-"]::selection, code[class*="language-"] ::selection {
    background: #C1DEF1;
}

/* Code blocks */
pre[class*="language-"] {
    padding: 1em;
    margin: .5em 0;
    overflow: auto;
    border: 1px solid #dddddd;
    background-color: white;
}

/* Inline code */
:not(pre) > code[class*="language-"] {
    padding: .2em;
    padding-top: 1px; padding-bottom: 1px;
    background: #f8f8f8;
    border: 1px solid #dddddd;
}

.token.comment,
.token.prolog,
.token.doctype,
.token.cdata {
    color: #008000; font-style: italic;
}

.token.namespace {
    opacity: .7;
}

.token.string {
    color: #A31515;
}

.token.directive.tag  .tag {
    background: #ffff00;
    color: #393A34;
}

/* overrides color-values for the Line Numbers plugin
 * http://prismjs.com/plugins/line-numbers/
 */
.line-numbers .line-numbers-rows {
    border-right-color: #a5a5a5;
}

.line-numbers-rows > span:before {
    color: #2B91AF;
}

/* overrides color-values for the Line Highlight plugin
* http://prismjs.com/plugins/line-highlight/
*/
.line-highlight {
    background: rgba(193, 222, 241, 0.2);
    background: -webkit-linear-gradient(left, rgba(193, 222, 241, 0.2) 70%, rgba(221, 222, 241, 0));
    background: linear-gradient(to right, rgba(193, 222, 241, 0.2) 70%, rgba(221, 222, 241, 0));
}`

const exampleJs = `import {Button} from '../Button';

// we export these, so we can use them in our Button.spec.js file
export const examples = [{
    name: 'Primary with text',
    category: 'Buttons',
    component: () => <Button appearance="primary">Click me</Button>
    displayProps: () => <Button>Choose to show different props here</Button>
}];

class Previews extends Component {

    const prismHTML = {
        __html: Prism.highlight(children, Prism.languages.jsx),
    };

    const clipboard = new Clipboard('.c-codeblock-copy', {
        target: (trigger) => {
            return trigger.nextElementSibling;
        }
    });

    clipboard.on('success', (event) => {
        event.trigger.textContent = 'code copied!';
        setTimeout(() => {
            event.clearSelection();
            event.trigger.textContent = 'copy code';
        }, 2000);
    });

    render() {
        return (<ReactPreviewApp
            examples={examples} />);
    }
};

export {Previews};`

const CodeblockHtmlExample = () => (
    <Codeblock language="html">
        {exampleHtml}
    </Codeblock>
);

const CodeblockCssExample = () => (
    <Codeblock language="css">
        {exampleCss}
    </Codeblock>
);

const CodeblockJsExample = () => (
    <Codeblock language="js">
        {exampleJs}
    </Codeblock>
);

const examples = [
    {
        name: 'HTML – default',
        category: 'Codeblock',
        component: CodeblockHtmlExample
    },
    {
        name: 'CSS',
        category: 'Codeblock',
        component: CodeblockCssExample
    },
    {
        name: 'JS',
        category: 'Codeblock',
        component: CodeblockJsExample
    }
];

export {examples};

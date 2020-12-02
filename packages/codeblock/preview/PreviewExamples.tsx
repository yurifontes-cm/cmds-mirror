import React, { Component, useState } from 'react';
import {Codeblock} from '../src';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';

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

const exampleDefault = `import {Button} from '../Button';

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

const exampleOneLine = `cm._domainkey`

const exampleNone = `I am setting up our Campaign Monitor account, and to improve the chances of our emails reaching the inbox of our subscribers, I need to authenticate our sending domain @ripcurl.com.au

Please add the following TXT record to our domain's DNS:

Name/host: cm._domainkey.ripcurl.com.au

Value: k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCybUGQ4xa/odvq9KJdE5mQkrW6cqFLn0ytwB70UGHpy2BG2NBeckxHRfRl7x3RaRApiRa+KxfeOLb58v5QBePqQXJXdW5TYWaONzvk3LbYOjtJEytvsVYud3qg7zamBGAHtrwKQsapyTgsrCn1THVszhw3fQq9Zr4/J4dfdOkdhQIDAQAB

TTL: 300

Let me know once this record is added so that I can finalise the authentication process.`



const CodeblockDefaultExample = () => (
    <div>
        <Codeblock id="default-example">
            {exampleDefault}
        </Codeblock>
    </div>
);

const CodeblockHtmlExample = () => (
    <Codeblock language="html" id="html-example">
        {exampleHtml}
    </Codeblock>
);

const CodeblockCssExample = () => (
    <Codeblock language="css" id="css-example">
        {exampleCss}
    </Codeblock>
);

const CodeblockJsExample = () => (
    <Codeblock language="js" id="js-example">
        {exampleJs}
    </Codeblock>
);

const CodeblockOneLineExample = () => (
    <Codeblock language="none" id="one-line-example">
        {exampleOneLine}
    </Codeblock>
);

const CodeblockNoneExample = () => (
    <Codeblock language="none" id="none-example">
        {exampleNone}
    </Codeblock>
);

const CodeblockMultipleExample = () => (
    <React.Fragment>
        <Codeblock language="js" id="js-example">
            {exampleJs}
        </Codeblock>
        <Codeblock language="none" id="none-example">
            {exampleNone}
        </Codeblock>
        <Codeblock language="none" id="one-line-example">
            {exampleOneLine}
        </Codeblock>
        <Codeblock language="css" id="css-example">
            {exampleCss}
        </Codeblock>
    </React.Fragment>
);

const CodeblockSuffixText = () => (
    <Codeblock language="none" id="appended-text" suffixText=".ripcurl.com.au">
        {exampleOneLine}
    </Codeblock>
);

const CodeblockButtonAlwaysVisible = () => (
    <React.Fragment>
        <Spacing below="large">
            <Banner>
                <p>The “Copy” button is always visible in these examples.</p>
                <p>By default, horizontal scrolling is disabled. <code>{`isScrollable={true}`}</code> needs to be applied to turn it on.</p>
            </Banner>
        </Spacing>
        <Codeblock language="js" id="js-example" isButtonVisible={true}>
            {exampleJs}
        </Codeblock>
        <Codeblock language="none" id="none-example" isButtonVisible={true}>
            {exampleNone}
        </Codeblock>
        <Codeblock language="none" id="one-line-example" isButtonVisible={true}>
            {exampleOneLine}
        </Codeblock>
        <Codeblock language="none" id="appended-text" suffixText=".ripcurl.com.au" isButtonVisible={true}>
            {exampleOneLine}
        </Codeblock>
        <Codeblock language="css" id="css-example" isButtonVisible={true}>
            {exampleCss}
        </Codeblock>
    </React.Fragment>
);

const CodeblockButtonLongString = () => (
    <React.Fragment>
        <Codeblock language="none" id="none-example" isButtonVisible={true}>
            {`https://g1eordgjtelklekljlk.deploycreatesend.com/screens/r/53EA7DB738BE17FA/sdflkgsjsf098093ikj2s909k53egd08hn3lj5ntgdf086uonhw98hdfoljgn09sdflkgsjsf098093ikj2s909k53egd08hn3lj5ntgdf086uonhw98hdfoljgn09`}
        </Codeblock>
    </React.Fragment>
);

const CodeblockScrollable = () => (
    <React.Fragment>
        <Spacing below="large">
            <Banner>
                <p>The “Copy” button is always visible in these examples.</p>
                <p>Horizontal scrolling is enabled with <code>{`isScrollable={true}`}</code>.</p>
            </Banner>
        </Spacing>
        <Codeblock language="js" id="js-example" isButtonVisible={true} isScrollable={true}>
            {exampleJs}
        </Codeblock>
        <Codeblock language="none" id="none-example" isButtonVisible={true} isScrollable={true}>
            {exampleNone}
        </Codeblock>
        <Codeblock language="none" id="one-line-example" isButtonVisible={true} isScrollable={true}>
            {exampleOneLine}
        </Codeblock>
        <Codeblock language="none" id="appended-text" suffixText=".ripcurl.com.au" isButtonVisible={true} isScrollable={true}>
            {exampleOneLine}
        </Codeblock>
        <Codeblock language="css" id="css-example" isButtonVisible={true} isScrollable={true}>
            {exampleCss}
        </Codeblock>
    </React.Fragment>
);

const CodeblockTypeSingleLine = () => (
    <React.Fragment>
        <Spacing between="large">
            <Banner>
                <p>This example is <code>type="single-line"</code>.</p>
            </Banner>
            <Codeblock
                language="none"
                id="one-line-example"
                type="single-line"
            >
                {`https://login.deploycreatesend.com/l/0F8C96E86323F7F9/85714F9A081D531A?ReturnUrl=%2Fcampaigns%2F3a406bcc2e2525f0%2Fdrafts%3FpageNumber%3D1&pageNumber=1`}
            </Codeblock>
            <Banner>
                <p>The “Copy” button is always visible in this example.</p>
                <p>It is <code>type="single-line"</code>.</p>
            </Banner>
            <Codeblock
                language="none"
                id="one-line-example"
                isButtonVisible={true}
                type="single-line"
            >
                {`https://login.deploycreatesend.com/l/0F8C96E86323F7F9/85714F9A081D531A?ReturnUrl=%2Fcampaigns%2F3a406bcc2e2525f0%2Fdrafts%3FpageNumber%3D1&pageNumber=1`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

const CodeblockScrollableNone = () => (
    <Codeblock language="none" id="none-example" isScrollable={true}>
        {exampleNone}
    </Codeblock>
);


const controls = [
    {
        name: 'Language',
        id: 'language',
        type: 'union',
        values: [
            {
                name: 'Javascript (default)',
                id: 'js',
                enableRule: (event: any, exampleState: any) => {
                    return {hasSuffixText: false};
                },
            },
            {
                name: 'HTML',
                id: 'html',
                enableRule: (event: any, exampleState: any) => {
                    return {hasSuffixText: false};
                },
            },
            {
                name: 'CSS',
                id: 'css',
                enableRule: (event: any, exampleState: any) => {
                    return {hasSuffixText: false};
                },
            },
            {
                name: 'None',
                id: 'none',
            },
        ],
    },

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Appended text',
                id: 'hasSuffixText',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        language: 'none',
                        isSingleLine: false,
                        isScrollable: false
                    };
                },
            },
            {
                name: 'Button always visible',
                id: 'isButtonVisible',
            },
            {
                name: 'Single line',
                id: 'isSingleLine',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasSuffixText: false
                    };
                },
            },
            {
                name: 'Horizontal scroll',
                id: 'isScrollable',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasSuffixText: false
                    };
                },
            },
        ],
    },
];


const codeSample: {[key: string]: string} = {
    js: `import {Button} from '../Button';

// we export these, so we can use them in our Button.spec.js file
export const examples = [{
    name: 'Primary with text',
    category: 'Buttons',
    component: () => <Button appearance="primary">Click me</Button>
    displayProps: () => <Button>Choose to show different props here</Button>
}];

class Previews extends Component {

    copyCode = (event: any) => {
        const {codeSnippet, copyCodeButton} = this;
        const {current} = codeSnippet;
        const rawMarkup = current.textContent;

        copy(rawMarkup);

        this.copyCodeButton.current.textContent = 'Copied';
        this.setState({isSelected: true});

        setTimeout(() => {
            this.copyCodeButton.current.textContent = 'Copy';
            this.setState({isSelected: false})
        }, 1200);
    }

    render() {
        return (<ReactPreviewApp
            examples={examples} />);
    }
};

export {Previews};`,
    css: `code[class*="language-"],
pre[class*="language-"] {
    white-space: pre-wrap;
}

code[class*="language-css"],
.token.attr-value {
    color: $cmds-g-color-periwinkle;
}

.token.property {
    color: $cmds-g-color-tangerine;
}

.token.attr-name {
    color: $cmds-g-color-grey;
}`,
    html: `<Spacing below="xx-large">
    <Spacing between="base">
        <h1 className="doc-h1">Layering</h1>
        <p className="doc-shortdesc">
            The layering values are used to update stacking order if elements need to be visible on top of other elements.
        </p>
    </Spacing>
</Spacing>`,
    none: `I am setting up our Campaign Monitor account, and to improve the chances of our emails reaching the inbox of our subscribers, I need to authenticate our sending domain @ripcurl.com.au

Please add the following TXT record to our domain's DNS:

Name/host: cm._domainkey.ripcurl.com.au

Value: k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCybUGQ4xa/odvq9KJdE5mQkrW6cqFLn0ytwB70UGHpy2BG2NBeckxHRfRl7x3RaRApiRa+KxfeOLb58v5QBePqQXJXdW5TYWaONzvk3LbYOjtJEytvsVYud3qg7zamBGAHtrwKQsapyTgsrCn1THVszhw3fQq9Zr4/J4dfdOkdhQIDAQAB

TTL: 300

Let me know once this record is added so that I can finalise the authentication process.`,
};

const controlSetup = {
    controls,
    defaultState: {
        language: 'js',
        isButtonVisible: false,
        isScrollable: false,
        isSingleLine: false,
        hasSuffixText: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (<div style={{maxWidth: '700px', width: '100%'}}>
                                <Codeblock
                                    suffixText={exampleState.hasSuffixText ? `.ripcurl.com.au` : undefined}
                                    type={exampleState.isSingleLine ? 'single-line' : 'multi-line'}
                                    isButtonVisible={exampleState.isButtonVisible}
                                    isScrollable={exampleState.isScrollable}
                                    language={exampleState.language}>
                                    {exampleState.hasSuffixText ? `cm._domainkey` : codeSample[exampleState.language]}
                                </Codeblock>
                            </div>)
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Default',
        category: 'Codeblock',
        component: CodeblockDefaultExample
    },
    {
        name: 'HTML',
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
    },
    {
        name: 'One line',
        category: 'Codeblock',
        component: CodeblockOneLineExample
    },
    {
        name: 'No syntax highlighting',
        category: 'Codeblock',
        component: CodeblockNoneExample
    },
    {
        name: 'Multiples',
        category: 'Codeblock',
        component: CodeblockMultipleExample
    },
    {
        name: 'Appended text',
        category: 'Codeblock',
        component: CodeblockSuffixText
    },
    {
        name: 'Button always visible',
        category: 'Codeblock Button',
        component: CodeblockButtonAlwaysVisible
    },
    {
        name: 'Long string',
        category: 'Codeblock Button',
        component: CodeblockButtonLongString
    },
    {
        name: 'Button always visible',
        category: 'Scrollable',
        component: CodeblockScrollable
    },
    {
        name: 'No language, button on hover',
        category: 'Scrollable',
        component: CodeblockScrollableNone
    },
    {
        name: 'Single line',
        category: 'Type',
        component: CodeblockTypeSingleLine
    },
];

export {examples};

import React from 'react';
import { Codeblock } from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';

const jsExampleCode = `import {Button} from '../Button';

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

export {Previews};`;

const htmlExampleCode = `<Spacing outsideSize="xx-large">
    <Spacing childrenSize="base">
        <h1 className="doc-h1">Layering</h1>
        <p className="doc-shortdesc">
            The layering values are used to update stacking order if elements need to be visible on top of other elements.
        </p>
    </Spacing>
</Spacing>`;

const cssExampleCode = `code[class*="language-"],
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
}`;

const exampleCode = '<Codeblock>' + '\n' + '{`' + jsExampleCode + '`}' + '\n' + '</Codeblock>' + '\n\n' +
                    '<Codeblock language="html">' + '\n' + '{`' + htmlExampleCode + '`}' + '\n' + '</Codeblock>' + '\n\n' +
                    '<Codeblock language="css">' + '\n' + '{`' + cssExampleCode + '`}' + '\n' + '</Codeblock>';

const CodeblockExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example (JavaScript)</h3>
            <Codeblock>{`import {Button} from '../Button';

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

export {Previews};`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">HTML example</h3>
            <Codeblock language="html">{`<Spacing outsideSize="xx-large">
    <Spacing childrenSize="base">
        <h1 className="doc-h1">Layering</h1>
        <p className="doc-shortdesc">
            The layering values are used to update stacking order if elements need to be visible on top of other elements.
        </p>
    </Spacing>
</Spacing>`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">CSS example</h3>
            <Codeblock language="css">{`code[class*="language-"],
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
}`}
            </Codeblock>
        </Spacing>
        <h3 className="doc-h3">Example code</h3>
        <Codeblock>
            {exampleCode}
        </Codeblock>
    </React.Fragment>
);

export { CodeblockExamples };

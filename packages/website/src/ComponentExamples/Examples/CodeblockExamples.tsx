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

const exampleCode = '<Codeblock language="html">' + '\n' + '{`' + htmlExampleCode + '`}' + '\n' + '</Codeblock>' + '\n\n' +
                    '<Codeblock language="css">' + '\n' + '{`' + cssExampleCode + '`}' + '\n' + '</Codeblock>'  + '\n\n' +
                    '<Codeblock language="none" suffixText=".ripcurl.com.au">' + '\n' + '{`' + 'cm._domainkey' + '`}' + '\n' + '</Codeblock>';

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
        <Spacing childrenSize="base">
            <h3 className="doc-h3">No language</h3>
            <Codeblock language="none">{`I am setting up our Campaign Monitor account, and to improve the chances of our emails reaching the inbox of our subscribers, I need to authenticate our sending domain @ripcurl.com.au

Please add the following TXT record to our domain's DNS:

Name/host: cm._domainkey.ripcurl.com.au

Value: k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCybUGQ4xa/odvq9KJdE5mQkrW6cqFLn0ytwB70UGHpy2BG2NBeckxHRfRl7x3RaRApiRa+KxfeOLb58v5QBePqQXJXdW5TYWaONzvk3LbYOjtJEytvsVYud3qg7zamBGAHtrwKQsapyTgsrCn1THVszhw3fQq9Zr4/J4dfdOkdhQIDAQAB

TTL: 300

Let me know once this record is added so that I can finalise the authentication process.`}
            </Codeblock>
        </Spacing>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Appended text (only when <code>language="none"</code>)</h3>
            <Codeblock language="none" id="appended-text" suffixText=".ripcurl.com.au">
                {`cm._domainkey`}
            </Codeblock>
        </Spacing>
        <h3 className="doc-h3">Example code</h3>
        <Codeblock language="html">
            {exampleCode}
        </Codeblock>
    </React.Fragment>
);

export { CodeblockExamples };

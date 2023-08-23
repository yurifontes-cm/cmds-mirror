import React from 'react';
import classNames from 'classnames';
import {Codeblock} from '../src';

const controls = [
    {
        name: 'Language',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Javascript (default)',
                id: 'js',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasSuffixText: false,
                    };
                },
            },
            {
                name: 'HTML',
                id: 'html',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasSuffixText: false,
                    };
                },
            },
            {
                name: 'CSS',
                id: 'css',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        hasSuffixText: false,
                    };
                },
            },
            {
                name: 'None',
                id: 'none',
            },
        ],
    },
    {
        name: 'Density',
        id: 'density',
        type: 'union',
        values: [
            {
                name: 'Regular',
                id: 'regular',
            },
            {
                name: 'Compact',
                id: 'compact',
            },
        ],
    },
    {
        name: 'Appended text',
        id: 'appended-text',
        type: 'options',
        viewCategories: ['none'],
        values: [
            {
                name: 'Appended text',
                id: 'hasSuffixText',
                hideOption: (exampleState: any) => {
                    return exampleState.isSingleLine === true || exampleState.isScrollable === true;
                },
                enableRule: (event: any, exampleState: any) => {
                    return {
                        isSingleLine: false,
                        isScrollable: false
                    };
                },
            },
        ]
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Button always visible',
                id: 'isButtonVisible',
            },
            {
                name: 'Single line',
                id: 'isSingleLine',
                hideOption: (exampleState: any) => {
                    return exampleState.hasSuffixText === true;
                }
            },
            {
                name: 'Horizontal scroll',
                id: 'isScrollable',
                hideOption: (exampleState: any) => {
                    return exampleState.hasSuffixText === true;
                }
            },
        ],
    },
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
    }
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
        density: 'regular',
        viewCategory: 'js',
        isButtonVisible: false,
        isScrollable: false,
        isSingleLine: false,
        hasSuffixText: false,
        theme: 'theme-none',
    },
}

const getCodeDescription = {
    true: 'domain key',
    false: 'component example'
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div style={{maxWidth: '700px', width: '100%'}}
            className={classNames({
                'c-codeblock-preview': true,
                [`c-codeblock-preview--${exampleState.theme}-theme`]: exampleState.theme,
            })}>
        <p>test intro text for accessibility</p>
        <Codeblock
            suffixText={exampleState.hasSuffixText ? `.ripcurl.com.au` : undefined}
            type={exampleState.isSingleLine ? 'single-line' : 'multi-line'}
            isButtonVisible={exampleState.isButtonVisible}
            isScrollable={exampleState.isScrollable}
            language={exampleState.viewCategory}
            density={exampleState.density}
            description={getCodeDescription[exampleState.hasSuffixText]}
        >
            {exampleState.hasSuffixText ? `cm._domainkey` : codeSample[exampleState.viewCategory]}
        </Codeblock>
        <p>test text after code</p>
        <button onClick={() => {}} style={{backgroundColor: 'lavender', color: 'black', padding: '1rem 1.5rem', marginTop: '2rem'}}>Click me</button>
    </div>)
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => {
            return `<Codeblock ${controlState.hasSuffixText ? `
    suffixText=".ripcurl.com.au"` : ''}
    type="${controlState.isSingleLine ? 'single-line' : 'multi-line'}" ${controlState.isButtonVisible ? `
    isButtonVisible={true}` : ''} ${controlState.isScrollable ? `
    isScrollable={true}` : ''}
    language="${controlState.viewCategory}" ${controlState.density === 'compact' ? `
    density="compact"` : ''}
>
    ${controlState.hasSuffixText ? `cm._domainkey` : '{`' + codeSample[controlState.viewCategory] + '`}'}
</Codeblock>
            `;
        },
    },
];

export {examples};

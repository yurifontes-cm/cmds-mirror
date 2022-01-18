import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Codeblock} from '@cmds/codeblock';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
        name: 'Appearance',
        id: 'appearance',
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
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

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

const CodeblockExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'regular',
        language: 'js',
        isButtonVisible: false,
        isScrollable: false,
        isSingleLine: false,
        hasSuffixText: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{maxWidth: '700px', width: '100%'}}>
                                <Codeblock
                                    suffixText={exampleState.hasSuffixText ? `.ripcurl.com.au` : undefined}
                                    type={exampleState.isSingleLine ? 'single-line' : 'multi-line'}
                                    isButtonVisible={exampleState.isButtonVisible}
                                    isScrollable={exampleState.isScrollable}
                                    language={exampleState.language}
                                    appearance={exampleState.appearance}
                                >
                                    {exampleState.hasSuffixText ? `cm._domainkey` : codeSample[exampleState.language]}
                                </Codeblock>
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['isSingleLine', 'hasSuffixText']}
                name="Codeblock"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                customChildProps={`{Your code here}`}
                overrideOutput={`
import React, {useState} from 'react';
import {Codeblock} from '@cmds/codeblock';

const Example = () => {
    return (
        <Codeblock
            language="${exampleState.language}" ${
                    exampleState.isButtonVisible === true
                        ? `
            isButtonVisible={true}`
                        : ''
                } ${
                    exampleState.appearance === 'compact'
                        ? `
            appearance="compact"`
                        : ''
                } ${
                    exampleState.isScrollable === true
                        ? `
            isScrollable={true}`
                        : ''
                } ${
                    exampleState.isSingleLine === true
                        ? `
            type="single-line"`
                        : ''
                } ${
                    exampleState.hasSuffixText === true
                        ? `
            suffixText=".ripcurl.com.au"`
                        : ''
                }
        >
            {\`${codeSample[exampleState.language]}\`}
        </Codeblock>
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {CodeblockExamples};

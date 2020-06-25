import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Codeblock} from '@cmds/codeblock';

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

const htmlExampleCode = `<Spacing below="xx-large">
    <Spacing between="base">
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

const noneExampleCode = `I am setting up our Campaign Monitor account, and to improve the chances of our emails reaching the inbox of our subscribers, I need to authenticate our sending domain @ripcurl.com.au

Please add the following TXT record to our domain's DNS:

Name/host: cm._domainkey.ripcurl.com.au

Value: k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCybUGQ4xa/odvq9KJdE5mQkrW6cqFLn0ytwB70UGHpy2BG2NBeckxHRfRl7x3RaRApiRa+KxfeOLb58v5QBePqQXJXdW5TYWaONzvk3LbYOjtJEytvsVYud3qg7zamBGAHtrwKQsapyTgsrCn1THVszhw3fQq9Zr4/J4dfdOkdhQIDAQAB

TTL: 300

Let me know once this record is added so that I can finalise the authentication process.`;

const sampleCode = '<Codeblock language="html">' + '\n' + '{`' + htmlExampleCode + '`}' + '\n' + '</Codeblock>' + '\n\n' +
                   '<Codeblock language="css">' + '\n' + '{`' + cssExampleCode + '`}' + '\n' + '</Codeblock>'  + '\n\n' +
                   '<Codeblock language="none" suffixText=".ripcurl.com.au">' + '\n' + '{`' + 'cm._domainkey' + '`}' + '\n' + '</Codeblock>';

interface ComponentProps {
    [key: string]: any;
}

const CodeblockExamplePreview = ({componentProps}: ComponentProps) => {
    const {language, hasSuffixText, isButtonVisible, isSingleLine} = componentProps;

    let exampleCode = '';
    switch (language) {
        case 'js':
            exampleCode = jsExampleCode;
            break;
        case 'html':
            exampleCode = htmlExampleCode;
            break;
        case 'css':
            exampleCode = cssExampleCode;
            break;
        case 'none':
            exampleCode = noneExampleCode;
            break;
    }

    return (
        <React.Fragment>
            <Codeblock {...componentProps}
                language={hasSuffixText ? 'none' : language}
                suffixText={hasSuffixText && '.ripcurl.com.au'}
                type={isSingleLine && 'single-line'}
            >
                {hasSuffixText ? `cm._domainkey` : exampleCode}
            </Codeblock>
        </React.Fragment>
    );
}

interface CodeblockStateProps {
    hasSuffixText?: boolean;
    isSingleLine?: boolean;
}

const CodeblockExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {hasSuffixText, isSingleLine} = stateProps as CodeblockStateProps;

    const bridgingStateProps = {
        ...stateProps,
        suffixText: hasSuffixText,
        type: isSingleLine,
    }

    const codeSampleConfig = {
        componentName: `Codeblock`,
        children: '{`' + jsExampleCode + '`}',
        implicitProperties: {
            isSingleLine: false
        },
        conditionalProperties: {
            language: {
                javascript: {
                    children: '{`' + jsExampleCode + '`}',
                },
                html: {
                    children: '{`' + htmlExampleCode + '`}',
                },
                css: {
                    children: '{`' + cssExampleCode + '`}',
                },
                none: {
                    children: '{`' + noneExampleCode + '`}',
                }
            },
            isButtonVisible: {
                true: {
                    isButtonVisible: [true]
                }
            },
            isScrollable: {
                true: {
                    isScrollable: [true]
                }
            },
            suffixText: {
                true: {
                    language: 'none',
                    children: '{`cm._domainkey`}',
                    suffixText: '.ripcurl.com.au',
                }
            },
            type: {
                true: {
                    type: 'single-line',
                }
            }
        },
        properties: {
            language: {
                type: 'string',
                disabledBy: {},
            },
            isButtonVisible: {
                type: 'boolean',
                disabledBy: {
                    isButtonVisible: [false],
                },
            },
            isScrollable: {
                type: 'boolean',
                disabledBy: {
                    isScrollable: [false],
                },
            },
            suffixText: {
                type: 'string',
                disabledBy: {
                    hasSuffixText: [false],
                }
            },
            type: {
                type: 'string',
                disabledBy: {},
            }
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="codeblock"
                defaultProps={
                    {
                        language: 'js',
                    }
                }
                attributesData={
                    {
                        'Language': [
                            {
                                type: 'choice',
                                propName: 'language',
                                value: 'js',
                                displayName: 'JavaScript',
                                disabledByProps: {
                                    hasSuffixText: [true],
                                }
                            },
                            {
                                type: 'choice',
                                propName: 'language',
                                value: 'html',
                                displayName: 'HTML',
                                disabledByProps: {
                                    hasSuffixText: [true],
                                }
                            },
                            {
                                type: 'choice',
                                propName: 'language',
                                value: 'css',
                                displayName: 'CSS',
                                disabledByProps: {
                                    hasSuffixText: [true],
                                }
                            },
                            {
                                type: 'choice',
                                propName: 'language',
                                value: 'none',
                                displayName: 'None',
                            },
                        ],
                        'Attributes': [
                            {
                                type: 'boolean',
                                propName: 'hasSuffixText',
                                value: false,
                                displayName: 'Appended text',
                                disabledByProps: {
                                    language: ['js', 'html', 'css'],
                                }
                            },
                            {
                                type: 'boolean',
                                propName: 'isButtonVisible',
                                value: false,
                                displayName: 'Button always visible',
                            },
                            {
                                type: 'boolean',
                                propName: 'isScrollable',
                                value: false,
                                displayName: 'Horizontal scrolling',
                                disabledByProps: {
                                    language: ['js', 'html', 'css'],
                                    hasSuffixText: [true]
                                }
                            },
                            {
                                type: 'boolean',
                                propName: 'isSingleLine',
                                value: false,
                                displayName: 'Single line',
                                disabledByProps: {
                                    hasSuffixText: [true]
                                }
                            },
                        ],
                    }
                }
                component={(componentProps) => <CodeblockExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export { CodeblockExamples };

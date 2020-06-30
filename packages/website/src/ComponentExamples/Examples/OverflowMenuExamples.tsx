import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const OverflowMenuExamplePreview = ({componentProps}: ComponentProps) => {
    return (
        <React.Fragment>
            <div style={{display: 'flex', justifyContent: 'center'}}>
                <OverflowMenu id="overflow-menu-example" {...componentProps}>
                    {componentProps.isLinkNewWindow ? (
                        <React.Fragment>
                            <OverflowMenuItem href="https://campaignmonitor.com/" isLinkNewWindow={true}>Campaign Monitor</OverflowMenuItem>
                            <OverflowMenuItem href="https://cmds.campmon.com/" isLinkNewWindow={true}>CMDS docs</OverflowMenuItem>
                        </React.Fragment>
                    ) : (
                        <React.Fragment>
                            <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem
                                hasDivider={componentProps.hasDivider}
                                onClick={() => console.log('Run a design and spam test')}>
                                Run a design and spam test
                            </OverflowMenuItem>
                            <OverflowMenuItem isDestructiveAction={true} onClick={() => console.log('Delete!')}>
                                Delete
                            </OverflowMenuItem>
                        </React.Fragment>
                    )}
                </OverflowMenu>
            </div>
        </React.Fragment>
    );
};

const OverflowMenuExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `OverflowMenu`,
        defaultProperties: `id="campaign-newsletter-august-menu" // ID must be unique so that only one menu can be open at a time on a single page`,
        implicitProperties: {
            hasDivider: false,
            isLinkNewWindow: false,
        },
    children: `<OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
    <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
    <OverflowMenuItem
        isDestructiveAction={true}
        onClick={() => console.log('Delete!')}
    >
        Delete
    </OverflowMenuItem>`,
        conditionalProperties: {
            position: {
                ['bottom-center']: {
                    position: 'bottom-center',
                },
                ['bottom-right']: {
                    position: 'bottom-right',
                },
                ['left-middle']: {
                    position: 'left-middle',
                },
                ['right-middle']: {
                    position: 'right-middle',
                },
                ['top-center']: {
                    position: 'top-center',
                },
                ['top-right']: {
                    position: 'top-right',
                },
            },
            hasDivider: {
                true: {
                    children: `<OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
    <OverflowMenuItem onClick={() => console.log('Run a design and spam test')} hasDivider={true}>Run a design and spam test</OverflowMenuItem>
    <OverflowMenuItem
        isDestructiveAction={true}
        onClick={() => console.log('Delete!')}
    >
        Delete
    </OverflowMenuItem>`,
                }
            },
            isLinkNewWindow: {
                true: {
                    children: `<OverflowMenuItem href="https://campaignmonitor.com/" isLinkNewWindow={true}>Campaign Monitor</OverflowMenuItem>
    <OverflowMenuItem href="https://cmds.campmon.com/" isLinkNewWindow={true}>CMDS docs</OverflowMenuItem>`,
                }
            }
        },
        properties: {
            position: {
                type: 'string',
                disabledBy: {
                    position: ['bottom-left']
                },
            },
            hasDivider: {
                type: 'boolean',
                disabledBy: {
                    hasDivider: [true],
                    isLinkNewWindow: [true]
                },
            },
            isActive: {
                type: 'boolean',
                disabledBy: {
                    isActive: [false]
                },
            },
            isLinkNewWindow: {
                type: 'boolean',
                disabledBy: {
                    isLinkNewWindow: [true]
                },
            }
        }
    }

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="overflow-menu"
            hasDisclaimer={true}
            disclaimerText="* If there is not enough space for the menu to be fully visible when open in its specified position, it will open in the opposite direction."
            defaultProps={{
                isActive: true,
                position: 'bottom-right',
            }}
            attributesData={{
                'Menu position *': [
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-center',
                        displayName: 'Bottom center',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-left',
                        displayName: 'Bottom left (component default)',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-right',
                        displayName: 'Bottom right',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'left-middle',
                        displayName: 'Left middle',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'right-middle',
                        displayName: 'Right middle',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'top-center',
                        displayName: 'Top center',
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'top-left',
                        displayName: 'Top right',
                    },
                ],
                Attributes: [
                    {
                        type: 'boolean',
                        propName: 'isActive',
                        value: true,
                        displayName: 'Menu remains open',
                    },
                    {
                        type: 'boolean',
                        propName: 'hasDivider',
                        value: true,
                        displayName: 'Add a divider',
                        disabledByProps: {
                            isLinkNewWindow: [true]
                        }
                    },
                    {
                        type: 'boolean',
                        propName: 'isLinkNewWindow',
                        value: true,
                        displayName: 'Menu with links that open in new window',
                        disabledByProps: {
                            hasDivider: [true]
                        }
                    },
                ],
            }}
            component={(componentProps) => <OverflowMenuExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
}

export {OverflowMenuExamples};

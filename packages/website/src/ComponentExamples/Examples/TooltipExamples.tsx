import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';
import {InfoIcon} from '@cmds/icon';

interface ComponentProps {
    [key: string]: any;
}

const TooltipExamplePreview = ({ componentProps }: ComponentProps) => {
    const { trigger } = componentProps;

    return (
        <React.Fragment>
            <div style={{display: 'flex', justifyContent: 'center'}}>
                {trigger === 'text' && (
                    <div>If you want to{' '}
                        <Tooltip id="tooltip-example" {...componentProps}>
                            <strong>add a tooltip</strong>
                            <div>💡 Tip: Don’t use a new line when inserting a tooltip you want to display inline.</div>
                        </Tooltip>
                        {' '}to your page</div>
                )}
                {trigger === 'icon' && (
                    <Tooltip id="tooltip-example" {...componentProps}>
                        <InfoIcon size="24" />
                        <div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>
                    </Tooltip>
                )}
                {trigger === 'none' && (
                    <TooltipPopover id="tooltip-example" arrowPosition="left-middle">
                        <p>Send from a company or business email address for best results. If you have one, use it here.</p>
                        <p>Using a free or generic email address such as Gmail, Yahoo, AOL, and Outlook is likely to cause your email to go to spam or bounce.</p>
                    </TooltipPopover>
                )}
            </div>
        </React.Fragment>
    );
}

const codeSampleConfig = (componentProps) => {
    const isTooltipBubbleOnly = componentProps.trigger === 'none';

    return ({
        componentName: isTooltipBubbleOnly ? `TooltipPopover` : `Tooltip`,
        children: `<strong>add a tooltip</strong>
    <div>💡 Tip: Don’t use a new line for the \`Tooltip\` component when inserting a tooltip you want to display inline.</div>`,
        implicitProperties: {
            isActive: false,
            trigger: 'icon',
        },
        conditionalProperties: {
            position: {
                'bottom-left': {
                    position: 'bottom-left',
                },
                'bottom-right': {
                    position: 'bottom-right',
                },
                'left-middle': {
                    position: 'left-middle',
                },
                'right-middle': {
                    position: 'right-middle',
                },
                'top-center': {
                    position: 'top-center',
                },
                'top-right': {
                    position: 'top-right',
                },
            },
            trigger: {
                text: {
                    children: `<strong>add a tooltip</strong>
    <div>💡 Tip: Don’t use a new line for the \`Tooltip\` component when inserting a tooltip you want to display inline.</div>`,
                },
                icon: {
                    children: `<InfoIcon size="24" />
    <div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>`,
                },
                none: {
                    children: `<p>Send from a company or business email address for best results. If you have one, use it here.</p>
    <p>Using a free or generic email address such as Gmail, Yahoo, AOL, and Outlook is likely to cause your email to go to spam or bounce.</p>`,
                    arrowPosition: `left-middle`,
                }
            },
        },
        properties: {
            position: {
                type: 'string',
                disabledBy: {
                    position: ['bottom-center']
                },
            },
            trigger: {
                type: 'string',
                disabledBy: {
                    trigger: ['text', 'none']
                },
            },
            isActive: {
                type: 'boolean',
                disabledBy: {
                    trigger: ['none']
                },
            }
        }
    }
)};

const TooltipExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSample = generateCodeSample(codeSampleConfig(stateProps), stateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="tooltip"
            defaultProps={
                {
                    position: 'bottom-center',
                    trigger: 'text',
                    isActive: true,
                }
            }
            attributesData={
                {
                    'Tooltip position': [
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'bottom-center',
                            displayName: 'Bottom center (default)',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'bottom-left',
                            displayName: 'Bottom left',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'bottom-right',
                            displayName: 'Bottom right',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'left-middle',
                            displayName: 'Left middle',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'right-middle',
                            displayName: 'Right middle',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'top-center',
                            displayName: 'Top center',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'position',
                            value: 'top-left',
                            displayName: 'Top right',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                    ],
                    'Tooltip trigger': [
                        {
                            type: 'choice',
                            propName: 'trigger',
                            value: 'text',
                            displayName: 'Inline text',
                        },
                        {
                            type: 'choice',
                            propName: 'trigger',
                            value: 'icon',
                            displayName: 'Icon',
                        },
                        {
                            type: 'choice',
                            propName: 'trigger',
                            value: 'none',
                            displayName: 'None',
                        },
                    ],
                    'Attributes': [
                        {
                            type: 'boolean',
                            propName: 'isActive',
                            value: true,
                            displayName: 'Always visible',
                            disabledByProps: {
                                trigger: ['none'],
                            }
                        },
                    ]
                }
            }
            component={(componentProps) => <TooltipExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
}

export {TooltipExamples};

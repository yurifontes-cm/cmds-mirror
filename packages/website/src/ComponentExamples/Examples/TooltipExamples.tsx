import React, { Component } from 'react';
import { InteractiveExample } from '../Content/InteractiveExample';

import { Tooltip } from '@cmds/tooltip';
import { InfoIcon } from '@cmds/icon';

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
            </div>
        </React.Fragment>
    );
}

const TooltipExamples = () => (
    <InteractiveExample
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
                    },
                    {
                        type: 'choice',
                        propName: 'position',
                        value: 'bottom-left',
                        displayName: 'Bottom left',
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
                ],
                'Attributes': [
                    {
                        type: 'boolean',
                        propName: 'isActive',
                        value: true,
                        displayName: 'Always visible',
                    },
                ]
            }
        }
        component={(componentProps) => <TooltipExamplePreview {...componentProps} />}
        code={`<Tooltip id="info-tip">
    <InfoIcon size="24" />
    <div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>
</Tooltip>

// Partial text Tooltip
<Tooltip id="inline-tip">
    <div>Tip on
        <strong>inserting a tooltip</strong>
        <div>💡 Tip: Don’t use a new line when inserting a tooltip you want to display inline.</div>
    </div>
</Tooltip>`}
    />
);

export { TooltipExamples };

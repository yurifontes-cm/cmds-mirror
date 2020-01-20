import React, {Component} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Divider} from '@cmds/divider';

interface ComponentProps {
    [key: string]: any;
}

const DividerExamplePreview = ({componentProps}: ComponentProps) => (
    <React.Fragment>
        <div>A divider appears below this paragraph.</div>
        <Divider {...componentProps} />
        <div>It is used to separate content.</div>
    </React.Fragment>
);

const DividerExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="divider"
            defaultProps={
                {
                    spacing: 'none',
                }
            }
            attributesData={
                {
                    'Spacing': [
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'tiny',
                            displayName: 'Tiny',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'base',
                            displayName: 'Base',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'large',
                            displayName: 'Large',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'x-large',
                            displayName: 'X-Large',
                        },
                        {
                            type: 'choice',
                            propName: 'spacing',
                            value: 'xx-large',
                            displayName: 'XX-Large',
                        },
                    ],
                }
            }
            component={(componentProps) => <DividerExamplePreview {...componentProps} />}
            code={
    `<Divider spacing="base" />

<Divider spacing="none" />`
            }
        />
    </React.Fragment>
);

export {DividerExamples};

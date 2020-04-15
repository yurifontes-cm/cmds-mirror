import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Divider} from '@cmds/divider';
import {generateCodeSample} from './exampleHelpers';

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

const DividerExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `Divider`,
        implicitProperties: {},
        conditionalProperties: {
            spacing: {
                tiny: {
                    spacing: 'tiny',
                },
                small: {
                    spacing: 'small',
                },
                base: {
                    spacing: 'base',
                },
                medium: {
                    spacing: 'medium',
                },
                large: {
                    spacing: 'large',
                },
                'x-large': {
                    spacing: 'x-large',
                },
                'xx-large': {
                    spacing: 'xx-large',
                }
            },
        },
        properties: {
            spacing: {
                type: 'string',
                disabledBy: {
                    spacing: ['none']
                },
            },
        }
    }

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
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
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {DividerExamples};

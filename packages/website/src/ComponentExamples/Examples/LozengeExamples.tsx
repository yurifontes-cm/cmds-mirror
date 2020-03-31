import React, {useState, useEffect} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Lozenge} from '@cmds/lozenge';

interface ComponentProps {
    [key: string]: any;
}

const LozengeExamplePreview = ({componentProps}: ComponentProps) => {
    const {appearance, isUppercase} = componentProps;

    return (
        <Lozenge {...componentProps}>
            {appearance === 'dark' ? `New tier` : `Developer`}
        </Lozenge>
    );
}

const LozengeExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `Lozenge`,
        children: `Developer`,
        implicitProperties: {
            appearance: 'light',
            isUppercase: true,
        },
        conditionalProperties: {
            appearance: {
                dark: {
                    appearance: 'dark',
                    children: 'New tier',
                },
            },
        },
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {
                    appearance: ['light'],
                },
            },
            isUppercase: {
                type: 'boolean',
                disabledBy: {
                    isUppercase: [true],
                },
            }
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="lozenge"
                defaultProps={
                    {
                        appearance: 'light',
                        isUppercase: true,
                    }
                }
                attributesData={
                    {
                        'Appearance': [
                            {
                                type: 'choice',
                                propName: 'appearance',
                                value: 'light',
                                displayName: 'Light',
                            },
                            {
                                type: 'choice',
                                propName: 'appearance',
                                value: 'dark',
                                displayName: 'Dark',
                            },
                        ],
                        'Attributes': [
                            {
                                type: 'boolean',
                                propName: 'isUppercase',
                                value: true,
                                displayName: 'Uppercase',
                            }
                        ]
                    }
                }
                component={(componentProps) => <LozengeExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {LozengeExamples};

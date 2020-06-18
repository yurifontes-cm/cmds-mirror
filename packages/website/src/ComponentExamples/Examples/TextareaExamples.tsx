import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Textarea} from '@cmds/textarea';

interface ComponentProps {
    [key: string]: any;
}

const TextareaExamplePreview = ({componentProps}: ComponentProps) => {
    const {
        description,
        hasPlaceholder,
        hasLabel,
        hasDescription,
        isCounterVisible,
        placeholder,
        required,
    } = componentProps;

    return (
        <Textarea
            {...componentProps}
            hideLabel={!hasLabel}
            placeholder={hasPlaceholder && placeholder}
            description={hasDescription && description}
            showRequiredStar={required && true}
            maxLength={isCounterVisible && '300'}
        />
    );
};

const codeSampleConfig = {
    componentName: `Textarea`,
    defaultProperties: `label="Favourite CMDS component and why"`,
    implicitProperties: {
        disabled: false,
        hasDescription: true,
        hasPlaceholder: true,
        hideLabel: false,
        isCounterVisible: false,
        isInvalid: false,
        required: false,
    },
    conditionalProperties: {
        hasDescription: {
            true: {
                description: 'This can give us ideas on how to improve',
            },
        },
        hasPlaceholder: {
            true: {
                placeholder: 'The Button! It’s easy to use',
            },
        },
        hideLabel: {
            true: {
                hideLabel: true,
            },
        },
    },
    properties: {
        disabled: {
            type: 'boolean',
            disabledBy: {},
        },
        hasDescription: {
            type: 'string',
            disabledBy: {
                hasDescription: [false],
            },
        },
        hideLabel: {
            type: 'boolean',
            disabledBy: {},
        },
        hasPlaceholder: {
            type: 'string',
            disabledBy: {
                hasPlaceholder: [false],
            },
        },
        errorMessage: {
            type: 'string',
            disabledBy: {
                isInvalid: [false],
            },
        },
        isCounterVisible: {
            type: 'boolean',
            disabledBy: {},
        },
        isInvalid: {
            type: 'boolean',
            disabledBy: {},
        },
        required: {
            type: 'boolean',
            disabledBy: {},
        },
        height: {
            type: 'string',
            disabledBy: {
                height: ['none'],
            },
        },
    },
};

interface TextareaStateProps {
    hasLabel?: boolean;
    hasDescription?: boolean;
    hasPlaceholder?: boolean;
}

const TextareaExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {hasLabel, hasDescription, hasPlaceholder} = stateProps as TextareaStateProps;

    const bridgingStateProps = {
        ...stateProps,
        hideLabel: !hasLabel,
        description: hasDescription,
        placeholder: hasPlaceholder,
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="textarea"
                defaultProps={{
                    description: 'This can give us ideas on how to improve',
                    errorMessage: 'Sorry, you need a better description',
                    label: 'Favourite CMDS component and why',
                    placeholder: 'The Button! It’s easy to use',
                    hasLabel: true,
                    hasPlaceholder: true,
                    hasDescription: true,
                    required: false,
                    isInvalid: false,
                    disabled: false,
                    isCounterVisible: false,
                }}
                attributesData={{
                    Attributes: [
                        {
                            type: 'boolean',
                            propName: 'required',
                            value: false,
                            displayName: 'Required',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasLabel',
                            value: true,
                            displayName: 'Label',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasPlaceholder',
                            value: true,
                            displayName: 'Placeholder',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasDescription',
                            value: true,
                            displayName: 'Description',
                        },
                        {
                            type: 'boolean',
                            propName: 'isInvalid',
                            value: false,
                            displayName: 'Error state',
                        },
                        {
                            type: 'boolean',
                            propName: 'disabled',
                            value: false,
                            displayName: 'Disabled',
                        },
                        {
                            type: 'boolean',
                            propName: 'isCounterVisible',
                            value: false,
                            displayName: 'Counter',
                        },
                    ],
                    Heights: [
                        {
                            type: 'choice',
                            propName: 'height',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'choice',
                            propName: 'height',
                            value: 'small',
                            displayName: 'Small',
                        },
                        {
                            type: 'choice',
                            propName: 'height',
                            value: 'medium',
                            displayName: 'Medium',
                        },
                        {
                            type: 'choice',
                            propName: 'height',
                            value: 'large',
                            displayName: 'Large',
                        },
                    ],
                }}
                component={(componentProps) => <TextareaExamplePreview {...componentProps} />}
                code={codeSample}
                //             code={
                // `<Textarea
                //     description="This can give us ideas on how to improve"
                //     id="textarea-description"
                //     label="Favourite CMDS component and why"
                //     placeholder="The Button! It’s easy to use"
                // />

                // // Autofocus (should only be applied on one element per page)
                // <Textarea
                //     isFocused={true}
                //     id="textarea-description-focus"
                //     label="Favourite CMDS component and why"
                // />

                // // Pre-filled
                // <Textarea
                //     isFocused={true}
                //     id="textarea-description-focus"
                //     label="Favourite CMDS component and why"
                // >
                //     The Card; it’s rather complex and has many features but is easy to use.
                // </Textarea>`
                //             }
            />
        </React.Fragment>
    );
};

export {TextareaExamples};

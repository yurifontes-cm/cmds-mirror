import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {SearchIcon} from '@cmds/icon';
import {generateCodeSample} from './exampleHelpers';

interface ComponentProps {
    [key: string]: any;
}

const InputExamplePreview = ({componentProps}: ComponentProps) => {
    const {
        connectRight,
        description,
        hasPlaceholder,
        hasLabel,
        hasDescription,
        placeholder,
        icon,
        required
    } = componentProps;

    return (
        <Input {...componentProps}
            connectRight={connectRight !== 'none' && (
                connectRight === 'select' ? (
                    <Select
                        defaultValue=""
                        hideLabel={true}
                        id="name-suffix"
                        placeholderText="Choose name suffix..."
                    >
                        <option>esq.</option>
                        <option>B.A.</option>
                        <option>B.A., Hons.</option>
                        <option>M.A.</option>
                        <option>M.Sc.</option>
                        <option>M.Eng</option>
                        <option>M.D.</option>
                        <option>Ph.D.</option>
                        <option>D.Phil.</option>
                    </Select>
                ) :
                connectRight === 'button' && (
                    <Button>Submit</Button>
                )
            )}
            hideLabel={!hasLabel}
            placeholder={hasPlaceholder && placeholder}
            description={hasDescription && description}
            icon={(icon !== 'none') && <SearchIcon size="16" />}
            iconPosition={(icon === 'right') && 'right' || (icon === 'left') && 'left'}
            showRequiredStar={required && true}
        />
    );
}

const InputExamples = () => {

    const [stateProps, onSetStateProps] = useState({});

    const codeSampleConfig = {
        componentName: `Input`,
        defaultProperties: `label="Full name"`,
        conditionalProperties: {
            required: {
                true: {
                    required: 'true',
                }
            },
            hasDescription: {
                true: {
                    description: 'Supplying all given names is optional'
                }
            },
            hasLabel: {
                // this does not work
                false: {
                    hideLabel: 'true',
                },
                // this works ok
                // true: {
                //     hideLabel: 'false',
                // }
            },
            // this does nothing
            hideLabel: {
                true: {
                    hideLabel: 'true'
                }
            },
            hasPlaceholder: {
                true: {
                    placeholder: 'Philip J. Fry'
                }
            },
            isInvalid: {
                true: {
                    isInvalid: 'true',
                }
            },
            disabled: {
                true: {
                    disabled: 'true',
                }
            },
            connectRight: {
                select: {
                    connectRight: `
        <Select
            defaultValue=""
            hideLabel={true}
            id="name-suffix"
            placeholderText="Choose name suffix..."
        >
            <option>esq.</option>
            <option>B.A.</option>
            <option>B.A., Hons.</option>
            <option>M.A.</option>
            <option>M.Sc.</option>
            <option>M.Eng</option>
            <option>M.D.</option>
            <option>Ph.D.</option>
            <option>D.Phil.</option>
        </Select>
    `
                },
                button: {
                    connectRight: `<Button>Submit</Button>`
                },
            },
            icon: {
                left: {
                    icon: `<SearchIcon size="16" />`,
                    iconPosition: `left`,
                },
                right: {
                    icon: `<SearchIcon size="16" />`,
                    iconPosition: `right`,
                }
            },
            iconPosition: {
                left: 'what',
                right: 'what?',
            }
        },
        properties: {
            required: {
                type: 'boolean',
                disabledBy: {},
            },
            errorMessage: {
                type: 'string',
                disabledBy: {
                    isInvalid: [false]
                },
            },
            hasDescription: {
                type: 'string',
                disabledBy: {
                    hasDescription: [true]
                }
            },
            hasLabel: {
                type: 'boolean',
                disabledBy: {
                    hasLabel: [true || false]
                },
            },
            hideLabel: {
                type: 'boolean',
                disabledBy: {
                    hasLabel: [true]
                },
            },
            hasPlaceholder: {
                type: 'string',
                disabledBy: {
                    hasPlaceholder: [true]
                }
            },
            isInvalid: {
                type: 'boolean',
                disabledBy: {},
            },
            disabled: {
                type: 'boolean',
                disabledBy: {},
            },
            connectRight: {
                type: 'function',
                disabledBy: {
                    connectRight: ['none']
                },
            },
            icon: {
                type: 'string',
                disabledBy: {
                    icon: ['none']
                },
            },
            iconPosition: {
                type: 'string',
                disabledBy: {},
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="input"
                defaultProps={
                    {
                        description: 'Supplying all given names is optional',
                        errorMessage: 'Please fill in this field',
                        label: 'Full name',
                        placeholder: 'Philip J. Fry',
                        icon: 'none',
                        connectRight: 'none',
                        hasLabel: true,
                        hasPlaceholder: true,
                        hasDescription: true,
                        required: false,
                        isInvalid: false,
                        disabled: false,
                    }
                }
                attributesData={
                    {
                        'Attributes': [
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
                        ],
                        'Connect right': [
                            {
                                type: 'choice',
                                propName: 'connectRight',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'choice',
                                propName: 'connectRight',
                                value: 'select',
                                displayName: 'Select',
                            },
                            {
                                type: 'choice',
                                propName: 'connectRight',
                                value: 'button',
                                displayName: 'Button',
                            },
                        ],
                        'Icon': [
                            {
                                type: 'choice',
                                propName: 'icon',
                                value: 'none',
                                displayName: 'None',
                            },
                            {
                                type: 'choice',
                                propName: 'icon',
                                value: 'left',
                                displayName: 'Left position',
                            },
                            {
                                type: 'choice',
                                propName: 'icon',
                                value: 'right',
                                displayName: 'Right position',
                            },
                        ],
                    }
                }
                component={(componentProps) => <InputExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {InputExamples};

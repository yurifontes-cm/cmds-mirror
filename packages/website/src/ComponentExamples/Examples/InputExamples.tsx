import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {Select} from '@cmds/select';
import {SearchIcon, CloseIcon} from '@cmds/icon';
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
        isCounterVisible,
        placeholder,
        iconSlotLeft,
        iconSlotRight,
        required,
    } = componentProps;

    console.log(componentProps);

    return (
        <Input
            {...componentProps}
            connectRight={
                connectRight !== 'none' &&
                (connectRight === 'select' ? (
                    <Select defaultValue="" hideLabel={true} id="name-suffix" placeholderText="Choose name suffix...">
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
                ) : (
                    connectRight === 'button' && <Button>Submit</Button>
                ))
            }
            hideLabel={!hasLabel}
            placeholder={hasPlaceholder && placeholder}
            description={hasDescription && description}
            iconSlotLeft={iconSlotLeft && <SearchIcon size="16" />}
            iconSlotRight={iconSlotRight && <CloseIcon size="16" />}
            showRequiredStar={required && true}
            maxLength={isCounterVisible && '30'}
        />
    );
};

interface InputStateProps {
    hasLabel?: boolean;
}

const InputExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {hasLabel} = stateProps as InputStateProps;

    const bridgingStateProps = {
        ...stateProps,
        hideLabel: !hasLabel,
    };

    /**
     * implicit props
     *
     * if something matches an implict prop value
     * it shouldn't be shown
     */

    const codeSampleConfig = {
        componentName: `Input`,
        defaultProperties: `label="Full name"`,
        // so if I encounter this, don't render the code
        implicitProperties: {
            hasDescription: false,
            hasPlaceholder: false,
            hideLabel: false,
            required: false,
            isInvalid: false,
            disabled: false,
            isCounterVisible: false,
            iconSlotLeft: false,
            iconSlotRight: false,
        },
        conditionalProperties: {
            required: {
                true: {
                    required: true,
                },
            },
            hasDescription: {
                true: {
                    description: 'Supplying all given names is optional',
                },
            },
            hideLabel: {
                true: {
                    hideLabel: true,
                },
            },
            hasPlaceholder: {
                true: {
                    placeholder: 'Philip J. Fry',
                },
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
    `,
                },
                button: {
                    connectRight: `<Button>Submit</Button>`,
                },
            },
            iconSlotLeft: {
                true: {
                    iconSlotLeft: `<SearchIcon size="16" />`,
                },
            },
            iconSlotRight: {
                true: {
                    iconSlotRight: `
        <Button
            onClick={() => console.log('Supply your own function')}
            id="clear-search-button"
            iconTitle="Clear search"
            isIconOnly={true}
        >
            <CloseIcon size="16" />
        </Button>
    `,
                },
            },
        },
        properties: {
            required: {
                type: 'boolean',
                disabledBy: {},
            },
            errorMessage: {
                type: 'string',
                disabledBy: {
                    isInvalid: [false],
                },
            },
            hasDescription: {
                type: 'string',
                disabledBy: {
                    hasDescription: [true],
                },
            },
            hideLabel: {
                type: 'boolean',
                disabledBy: {
                    hasLabel: [true],
                },
            },
            hasPlaceholder: {
                type: 'string',
                disabledBy: {
                    hasPlaceholder: [true],
                },
            },
            isInvalid: {
                type: 'boolean',
                disabledBy: {},
            },
            disabled: {
                type: 'boolean',
                disabledBy: {},
            },
            isCounterVisible: {
                type: 'boolean',
                disabledBy: {},
            },
            connectRight: {
                type: 'function',
                disabledBy: {
                    connectRight: ['none'],
                },
            },
            iconSlotLeft: {
                type: 'function',
                disabledBy: {
                    iconSlotLeft: [false],
                },
            },
            iconSlotRight: {
                type: 'function',
                disabledBy: {
                    iconSlotRight: [false],
                },
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="input"
                defaultProps={{
                    description: 'Supplying all given names is optional',
                    errorMessage: 'Please fill in this field',
                    label: 'Full name',
                    placeholder: 'Philip J. Fry',
                    connectRight: 'none',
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
                    Icon: [
                        {
                            type: 'boolean',
                            propName: 'iconSlotLeft',
                            value: false,
                            displayName: 'Left position',
                        },
                        {
                            type: 'boolean',
                            propName: 'iconSlotRight',
                            value: false,
                            displayName: 'Right position',
                        },
                    ],
                }}
                component={(componentProps) => <InputExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
};

export {InputExamples};

import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import {SearchIcon, CloseIcon} from '@cmds/icon';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Connect right',
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Select',
                id: 'select',
            },
            {
                name: 'Button',
                id: 'button',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
        ],
    },
    {
        name: 'Icon',
        id: 'icon',
        type: 'options',
        values: [
            {
                name: 'Left position',
                id: 'iconSlotLeft',
            },
            {
                name: 'Right position',
                id: 'iconSlotRight',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'hasLabel',
        value: true,
        override: {
            hasLabel: null,
            label: `Full name`,
        },
    },
    {
        prop: 'hasLabel',
        value: false,
        override: {
            hasLabel: null,
            label: `Full name`,
            hideLabel: true,
        },
    },
    {
        prop: 'isInvalid',
        value: true,
        override: {
            isInvalid: true,
            errorMessage: `Please fill in this field`,
        },
    },
    {
        prop: 'isInvalid',
        value: false,
        override: {
            isInvalid: null,
        },
    },
    {
        prop: 'required',
        value: false,
        override: {
            required: null,
        },
    },
    {
        prop: 'hasPlaceholder',
        value: true,
        override: {
            hasPlaceholder: null,
            placeholderText: `Philip J. Fry`,
        },
    },
    {
        prop: 'hasPlaceholder',
        value: false,
        override: {
            hasPlaceholder: null,
        },
    },
    {
        prop: 'hasDescription',
        value: true,
        override: {
            hasDescription: null,
            description: `Supplying all given names is optional`,
        },
    },
    {
        prop: 'hasDescription',
        value: false,
        override: {
            hasDescription: null,
        },
    },
    {
        prop: 'isCounterVisible',
        value: true,
        override: {
            isCounterVisible: true,
            maxLength: 80,
        },
    },
    {
        prop: 'isCounterVisible',
        value: false,
        override: {
            isCounterVisible: null,
        },
    },
    {
        prop: 'disabled',
        value: false,
        override: {
            disabled: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const InputExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const displayConnectRight: {[key: string]: any} = {
        select: (
            <Select
                defaultValue=""
                label="Suffix"
                hideLabel={true}
                id="name-suffix"
                placeholderText="Choose name suffix...">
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
        ),
        button: <Button id="example-input-connect-right">Submit</Button>,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Input
                                    id="example-input"
                                    label="Full name"
                                    onChange={() => {}}
                                    {...{
                                        connectRight: displayConnectRight[exampleState.connectRight],
                                        required: exampleState.required,
                                        hideLabel: !exampleState.hasLabel,
                                        placeholder: exampleState.hasPlaceholder && 'Philip J. Fry',
                                        description:
                                            exampleState.hasDescription && 'Supplying all given names is optional',
                                        errorMessage: exampleState.isInvalid && 'Please fill in this field',
                                        disabled: exampleState.disabled,
                                        isInvalid: exampleState.isInvalid,
                                        isCounterVisible: exampleState.isCounterVisible,
                                        maxLength: exampleState.isCounterVisible && 80,
                                        iconSlotLeft: exampleState.iconSlotLeft && <SearchIcon size="16" />,
                                        iconSlotRight: exampleState.iconSlotRight && <CloseIcon size="16" />,
                                    }}
                                />
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['hasPlaceholder', 'hasDescription', 'iconSlotLeft', 'iconSlotRight', 'connectRight']}
                name="Input"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`
    id="full-name"
    onChange={(event) => {
        console.log('event:' , event.currentTarget.value);
    }}
    onBlur={(event) => {
        // can also handle blur events and anything an input can use
        console.log('event:' , event.currentTarget.value);
    }}
                ${exampleState.iconSlotLeft ? `
    iconSlotLeft={<SearchIcon size="16" />}` : ''} ${
                    exampleState.iconSlotRight ? `
    iconSlotRight={<CloseIcon size="16" />}` : ''
                } ${
                    exampleState.connectRight === 'select'
                        ? `\n\tconnectRight={
        <Select
            defaultValue=""
            label="Suffix"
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
    }`
                        : ''
                } ${
                    exampleState.connectRight === 'button'
                        ? `\n\tconnectRight={<Button id="example-input-connect-right">Submit</Button>}`
                        : ''
                }
                `}
            />
        </div>
    );
};

export {InputExamples};

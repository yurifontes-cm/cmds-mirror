import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Select} from '@cmds/select';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Menu options',
        id: 'menu',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Pre-selected option',
                id: 'pre-selected',
            },
            {
                name: 'Has disabled options',
                id: 'disabled-options',
            },
        ],
    },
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
                disableRule: (exampleState: any) => {
                    return exampleState.hasCustomPlaceholder === true;
                },
            },
            {
                name: 'Custom placeholder',
                id: 'hasCustomPlaceholder',
                enableRule: (event: any, exampleState: any) => {
                    return {hasPlaceholder: true};
                },
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const SelectExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        menu: 'default',
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasCustomPlaceholder: false,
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

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Select
                                    id="example-input"
                                    label="What beverage would you like to order?"
                                    placeholderText={
                                        exampleState.hasCustomPlaceholder ? 'Choose a beverage' : undefined
                                    }
                                    {...{
                                        connectRight: exampleState.connectRight === 'button' && (
                                            <Button id="select-connect-right">Order</Button>
                                        ),
                                        required: exampleState.required,
                                        hideLabel: !exampleState.hasLabel,
                                        hasPlaceholder: exampleState.hasPlaceholder,
                                        errorMessage: exampleState.isInvalid && 'Please select an option',
                                        disabled: exampleState.disabled,
                                        isInvalid: exampleState.isInvalid,
                                    }}>
                                    <option>Green tea</option>
                                    <option>Filter coffee</option>
                                    <option>Full cream milk</option>
                                    <option>Chocolate milk</option>
                                    <option>Berry fruit juice</option>
                                    <option>Vegetable juice</option>
                                    <option selected={exampleState.menu === 'pre-selected' && true}>
                                        Vegan protein shake
                                    </option>
                                    <option disabled={exampleState.menu === 'disabled-options' && true}>
                                        Coca Cola
                                    </option>
                                    <option disabled={exampleState.menu === 'disabled-options' && true}>
                                        Coke No Sugar
                                    </option>
                                    <option disabled={exampleState.menu === 'disabled-options' && true}>Sprite</option>
                                    <option>Tap water</option>
                                    <option>Sparkling water</option>
                                </Select>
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
                hiddenProps={['menu', 'connectRight']}
                name="Select"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`<Select 
    id="example-select"${
        exampleState.hasCustomPlaceholder
            ? `
    placeholderText="Choose a beverage"`
            : ``
    }${
                    exampleState.disabled
                        ? `
    disabled={true}`
                        : ``
                }${
                    exampleState.isInvalid
                        ? `
    isInvalid={true}
    errorMessage="Please select an option"`
                        : ``
                }${
                    !exampleState.hasLabel
                        ? `
    hideLabel={true}`
                        : ``
                }${
                    exampleState.required
                        ? `
    required={true}`
                        : ``
                }${
                    !exampleState.hasPlaceholder
                        ? `
    hasPlaceholder={false}`
                        : ``
                }${
                    exampleState.connectRight === 'button'
                        ? `
    connectRight={<Button id="select-connect-right">Order</Button>}`
                        : ''
                }
    onChange={(event) => {
        setSelectedValue(event.currentTarget.value)}
    }>
    <option>Green tea</option>
    <option>Filter coffee</option>
    <option>Full cream milk</option>
    <option>Chocolate milk</option>
    <option>Berry fruit juice</option>
    <option>Vegetable juice</option>
    <option${exampleState.menu === 'pre-selected' ? ` selected={true}` : ''}>Vegan protein shake</option>
    <option${exampleState.menu === 'disabled-options' ? ` disabled={true}` : ''}>Coca Cola</option>
    <option${exampleState.menu === 'disabled-options' ? ` disabled={true}` : ''}>Coke No Sugar</option>
    <option${exampleState.menu === 'disabled-options' ? ` disabled={true}` : ''}>Sprite</option>
    <option>Tap water</option>
    <option>Sparkling water</option>
</Select>`}
                alwaysRenderProps={`\n\tid="example-select"
    onChange={(event) => {setSelectedValue(event.currentTarget.value)}} // use a hook ${
        exampleState.connectRight === 'button'
            ? `\n\tconnectRight={<Button id="select-connect-right">Order</Button>}`
            : ''
    }`}
                customChildProps={`<option>Green tea</option>
    <option>Filter coffee</option>
    <option>Full cream milk</option>
    <option>Chocolate milk</option>
    <option>Berry fruit juice</option>
    <option>Vegetable juice</option>
    <option${exampleState.menu === 'pre-selected' ? ` selected={true}` : ''}>Vegan protein shake</option>
    <option${exampleState.menu === 'disabled-options' ? ` disabled={true}` : ''}>Coca Cola</option>
    <option${exampleState.menu === 'disabled-options' ? ` disabled={true}` : ''}>Coke No Sugar</option>
    <option${exampleState.menu === 'disabled-options' ? ` disabled={true}` : ''}>Sprite</option>
    <option>Tap water</option>
    <option>Sparkling water</option>`}
            />
        </div>
    );
};

export {SelectExamples};

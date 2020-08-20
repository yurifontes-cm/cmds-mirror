import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Typeahead} from '@cmds/typeahead';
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
        name: 'Variant',
        id: 'variant',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Group',
                id: 'group',
            },
            {
                name: 'With prefix text',
                id: 'prefix',
            },
            {
                name: 'Custom filter',
                id: 'custom-filter',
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
                name: 'Multi-select',
                id: 'isMulti',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },

            {
                name: 'Show “No options” text',
                id: 'isNoOptionsTextVisible',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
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
        value: false,
        override: {
            hideLabel: true,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const filterDataset: {value: string; label: string}[] = [
    {
        value: 'wolf',
        label: 'Wolf',
    },
    {
        value: 'hawk',
        label: 'Hawk',
    },
    {
        value: 'whale',
        label: 'Whale',
    },
];

const associatedWords: {[key: string]: string} = {
    air: 'hawk',
    water: 'whale',
    land: 'wolf',
};

const customFilterLocation = (candidate: any, input: any) => {
    if (input) {
        return candidate.value.includes(input) || associatedWords[input] === candidate.value;
    }

    return true;
};

const TypeaheadExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        variant: 'default',
        connectRight: 'none',
        isMulti: false,
        hasLabel: true,
        isDisabled: false,
        isInvalid: false,
        isNoOptionsTextVisible: true,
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

    const customFilter = exampleState.variant === 'custom-filter' ? customFilterLocation : undefined;

    const connectRightType: {[key: string]: any} = {
        button: `<Button id="click">Click me</Button>`,
    };

    const connectRightOption: {[key: string]: any} = {
        button: <Button id="click">Click me</Button>,
    };
    const renderConnectRight =
        exampleState.connectRight !== 'none' ? `\n\tconnectRight={${connectRightType[exampleState.connectRight]}}` : '';

    const renderedOptionsByVariant: {[key: string]: any} = {
        group: [
            {
                label: 'UI services',
                options: [
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ],
            },
            {
                label: 'UX2',
                options: [
                    {value: 'sam', label: 'Sam'},
                    {value: 'heini', label: 'Heini'},
                    {value: 'leo', label: 'Leo'},
                    {value: 'amogh', label: 'Amogh'},
                ],
            },
        ],
        'custom-filter': filterDataset,
        default: [
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ],
    };

    const renderCustomFilter =
        exampleState.variant === 'custom-filter'
            ? `
    filterOption={(candidate, input) => {
        if (input) {
            return candidate.value.includes(input) || associatedWords[input] === candidate.value;
        }

        return true;
    }}`
            : '';

    const renderedOptions = renderedOptionsByVariant[exampleState.variant] || renderedOptionsByVariant.default;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Typeahead
                                    id="Default"
                                    label="Default typeahead"
                                    hideLabel={!exampleState.hasLabel}
                                    onChange={(selected) => {
                                        console.log('you selected', selected);
                                    }}
                                    isMulti={exampleState.isMulti}
                                    prefixText={exampleState.variant === 'prefix' ? `@` : undefined}
                                    options={renderedOptions}
                                    placeholder="Select your name"
                                    connectRight={connectRightOption[exampleState.connectRight]}
                                    filterOption={customFilter}
                                    isDisabled={exampleState.isDisabled}
                                    errorMessage="Please select an option"
                                    isInvalid={exampleState.isInvalid}
                                    isNoOptionsTextVisible={exampleState.isNoOptionsTextVisible}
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
                wrappingCodePrefix={
                    exampleState.variant === 'custom-filter'
                        ? `const associatedWords: {[key: string]: string} = {
    air: 'hawk',
    water: 'whale',
    land: 'wolf',
};\n\n`
                        : ''
                }
                hiddenProps={['variant', 'connectRight', 'hasLabel', 'hasPlaceholder', 'hasDefaultValue', 'hasError']}
                alwaysRenderProps={`
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    label="Default typeahead"
    options={${JSON.stringify(
                    renderedOptions
                )}}\n\t${renderConnectRight}${renderCustomFilter}`}
                name="Typeahead"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
            />
        </div>
    );
};

export {TypeaheadExamples};

import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Typeahead} from '@cmds/typeahead';
import {Button} from '@cmds/button';
import {components} from 'react-select';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {Checkbox} from '@cmds/checkbox';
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
        type: 'select',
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
            {
                name: 'Customized MenuList',
                id: 'custom-menulist',
            },
            {
                name: 'Customized Options',
                id: 'custom-options',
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
                name: 'Custom no options message',
                id: 'hasCustomNoOptionsMessage',
            },
            {
                name: 'Hide selected options',
                id: 'isSelectedOptionsHidden',
            },
            {
                name: 'Custom text cursor',
                id: 'hasCustomCursor',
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
const conditionalProperties: ConditionalProperty[] = [];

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

const CustomOption = (props) => {
    return (
        <components.Option className="cmds-typeahead__checkbox-option" {...props}>
            <Checkbox
                name="names"
                onChange={() => {
                    console.log('clicked!');
                }}
                id={props.value}
                checked={props.isSelected}
                label={props.label}
            />
        </components.Option>
    );
};

const CustomMenuList = (props) => {
    return (
        <div>
            <Button
                appearance="flat-primary"
                id="groupbutton"
                onClick={() => {
                    console.log('you clicked the button');
                }}>
                Click me
            </Button>
            <components.MenuList className="wat" {...props} />
        </div>
    );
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
        isSelectedOptionsHidden: false,
        hasCustomNoOptionsMessage: false,
        hasCustomCursor: false,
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
        button: `<Button appearance="flat-primary" id="click">Click me</Button>`,
    };

    const connectRightOption: {[key: string]: any} = {
        button: <Button appearance="flat-primary" id="click">Click me</Button>,
    };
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

    const renderedOptions = renderedOptionsByVariant[exampleState.variant] || renderedOptionsByVariant.default;

    const componentList = {
        'custom-menulist': {MenuList: CustomMenuList},
        'custom-options': {Option: CustomOption},
    };

    const noOptionsMessageText = exampleState.hasCustomNoOptionsMessage ? 'No available options' : 'No options';
    const noOptionsMessage = exampleState.isNoOptionsTextVisible ? () => noOptionsMessageText : () => null;

    const components = componentList[exampleState.variant] || undefined;

    const [typeaheadInputValue, setTypeaheadInputValue] = useState('');

    const [typeaheadSelectedValue, setTypeaheadSelectedValue] = useState(undefined);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Typeahead
                                    id="Default"
                                    label="Default typeahead"
                                    hideLabel={!exampleState.hasLabel}
                                    onChange={(selected) => {
                                        setTypeaheadSelectedValue(selected);
                                    }}
                                    value={typeaheadSelectedValue}
                                    onInputChange={(inputValue) => {
                                        setTypeaheadInputValue(inputValue);
                                    }}
                                    inputValue={typeaheadInputValue}
                                    components={components}
                                    isMulti={exampleState.isMulti}
                                    prefixText={exampleState.variant === 'prefix' ? `@` : undefined}
                                    options={renderedOptions}
                                    placeholder="Select your name"
                                    connectRight={connectRightOption[exampleState.connectRight]}
                                    filterOption={customFilter}
                                    isDisabled={exampleState.isDisabled}
                                    errorMessage="Please select an option"
                                    isInvalid={exampleState.isInvalid}
                                    noOptionsMessage={noOptionsMessage}
                                    hideSelectedOptions={exampleState.isSelectedOptionsHidden}
                                    styles={exampleState.hasCustomCursor ?
                                        {
                                            control: (typeaheadStyles) => ({
                                                ...typeaheadStyles,
                                                cursor: 'text',
                                            }),
                                        }
                                    : undefined}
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
                name="Typeahead"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Typeahead} from '@cmds/typeahead';${exampleState.variant === 'custom-options' ? `
import {Checkbox} from '@cmds/checkbox';` : ''}
${
    exampleState.variant === 'custom-filter'
        ? `
const associatedWords: {[key: string]: string} = {
    air: 'hawk',
    water: 'whale',
    land: 'wolf',
};`
        : ''
}${
                    exampleState.variant === 'custom-menulist'
                        ? `
import {components} from 'react-select';
// a full list of custom components can be found here: https://react-select.com/components

const CustomMenuList = (props) => {
    return (
        <div>
            <Button
                appearance="flat-primary"
                id="groupbutton" onClick={() => {
                console.log('you clicked the button');
            }}>Click me</Button>
                <components.MenuList className="custom-classname" {...props} />
        </div>);
}
`
                        : ``
                }${
                    exampleState.variant === 'custom-options'
                        ? `
import {components} from 'react-select';
// a full list of custom components can be found here: https://react-select.com/components

const CustomOption = (props) => {
    return (<components.Option className="cmds-typeahead__checkbox-option" {...props}>
        <Checkbox
            name="names" onChange={() => {
            console.log('clicked!');
        }} id={props.value} checked={props.isSelected} type="checkbox" label={props.label} />
    </components.Option>);
};
`
                        : ``
                }
const Example = () => {

    const [typeaheadInputValue, setTypeaheadInputValue] = useState('');

    const [typeaheadSelectedValue, setTypeaheadSelectedValue] = useState(undefined);

    return (
        <Typeahead
            onInputChange={(inputValue) => {
                setTypeaheadInputValue(inputValue);
            }}
            inputValue={typeaheadInputValue}
            onChange={(selected) => {
                setTypeaheadSelectedValue(selected);
            }}
            value={typeaheadSelectedValue}
            id="example-typeahead"${
                exampleState.isNoOptionsTextVisible ? `
            noOptionsMessage={() => '${noOptionsMessageText}'}` : `
            noOptionsMessage={() => null}`
            }${
                exampleState.isMulti
                    ? `
            isMulti={true}`
                    : ''
            }${
                    exampleState.variant === 'prefix'
                        ? `
            prefixText="@"`
                        : ''
                }${
                    !exampleState.hasLabel
                        ? `
            hideLabel={true}`
                        : ``
                }${
                    exampleState.isDisabled
                        ? `
            isDisabled={true}`
                        : ``
                }${
                    exampleState.isInvalid
                        ? `
            isInvalid={true}`
                        : ``
                }${
                    exampleState.isSelectedOptionsHidden
                        ? `
            hideSelectedOptions={true}`
                        : ``
                }${
                    exampleState.connectRight !== 'none'
                        ? `
            connectRight={${connectRightType[exampleState.connectRight]}}`
                        : ''
                }${
                    exampleState.variant === 'custom-filter'
                        ? `
            filterOption={(candidate, input) => {
                if (input) {
                    return candidate.value.includes(input) || associatedWords[input] === candidate.value;
                }

                return true;
            }}`
                        : ``
                }${
                    exampleState.variant === 'custom-menulist'
                        ? `
            components={{MenuList: CustomMenuList}}`
                        : ``
                }${
                    exampleState.variant === 'custom-options'
                        ? `
            components={{Option: CustomOption}}`
                        : ``
                }
            placeholder="Select your name"
            errorMessage="Please select an option"
            label="Default typeahead"
            options={${JSON.stringify(renderedOptions)}} ${exampleState.hasCustomCursor ? `
            styles={{
                control: (typeaheadStyles) => ({
                    ...typeaheadStyles,
                    cursor: 'text',
                }),
            }}` : ''}
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {TypeaheadExamples};

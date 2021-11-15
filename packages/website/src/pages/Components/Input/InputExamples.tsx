import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Input, SearchInput} from '@cmds/input';
import {Select} from '@cmds/select';
import {SearchIcon, CloseIcon} from '@cmds/icon';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Input',
                id: 'input',
            },
            {
                name: 'SearchInput',
                id: 'search-input',
            },
        ],
    },
    {
        name: 'Connect right',
        viewCategories: ['input'],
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
        viewCategories: ['input'],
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
        viewCategories: ['input'],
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
    {
        name: 'Attributes',
        viewCategories: ['search-input'],
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Clearable',
                id: 'isClearable',
            },
            {
                name: 'Show label (hidden by default)',
                id: 'showLabel',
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

const InputExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        viewCategory: 'input',
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
        isClearable: true,
        hasCustomRef: false,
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

    const [searchTerm, setSearchTerm] = useState('');

    const codeSample = {
        'input': `import React, {useState} from 'react';
import {Input} from '@cmds/input';
import {Button} from '@cmds/button';
import {CloseIcon, SearchIcon} from '@cmds/icon';
import {Select} from '@cmds/select';

const Example = () => {

    const [inputValue, setInputValue] = useState('');

    return (
        <Input
            value={inputValue}
            id="full-name"
            label="Full name" ${
                !exampleState.hasLabel
                    ? `
            hideLabel={true}`
                    : ''
            } ${
                    exampleState.disabled
                        ? `
            disabled={true}`
                        : ''
                } ${
                    exampleState.required
                        ? `
            required={true}`
                        : ''
                } ${
                    exampleState.isCounterVisible
                        ? `
            maxLength={80}
            isCounterVisible={true}`
                        : ''
                } ${
                    exampleState.isInvalid
                        ? `
            errorMessage="Please fill in this field"
            isInvalid={true}`
                        : ''
                } ${
                    exampleState.hasPlaceholder
                        ? `
            placeholder="Philip J. Fry"`
                        : ''
                } ${
                    exampleState.hasDescription
                        ? `
            description="Supplying all given names is optional"`
                        : ''
                }
            onChange={(event) => {
                const {currentTarget} = event;

                const {value} = currentTarget;

                setInputValue(value);
            }}
            onBlur={(event) => {
                // can also handle blur events and anything an input can use
                console.log('event:' , event.currentTarget.value);
            }} ${
                exampleState.iconSlotLeft
                    ? `
            iconSlotLeft={<SearchIcon size="16" />}`
                    : ''
            } ${
                    exampleState.iconSlotRight
                        ? `
            iconSlotRight={<CloseIcon size="16" />}`
                        : ''
                } ${
                    exampleState.connectRight === 'select'
                        ? `
            connectRight={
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
                        ? `
            connectRight={<Button id="example-input-connect-right">Submit</Button>}`
                        : ''
                }
        />
    );
}

export {Example};`,
        'search-input': `import React, {useState} from 'react';
import {SearchInput} from '@cmds/input';

const Example = () => {

    const [searchTerm, setSearchTerm] = useState('');

    return (
        <SearchInput
            id="example-search-input"
            label="Search lists"
            onChange={(event: React.FormEvent<HTMLInputElement>) => {
                const {value} = event.currentTarget;

                setSearchTerm(value);
            }} ${
                exampleState.isClearable ? `
            onClear={() => setSearchTerm('')}` : ''}
            value={searchTerm} ${
                exampleState.showLabel ? `
            hideLabel={false}` : ''
            }
        />
    );
}

export {Example};`,
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                            {exampleState.viewCategory === 'input' ?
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
                            :
                                <SearchInput
                                    id="example-search-input"
                                    label="Search lists"
                                    onChange={(event: React.FormEvent<HTMLInputElement>) => {
                                        const {value} = event.currentTarget;

                                        setSearchTerm(value);
                                    }}
                                    onClear={exampleState.isClearable ? () => setSearchTerm('') : undefined}
                                    value={searchTerm}
                                    {...{
                                        hideLabel: !exampleState.showLabel,
                                    }}
                                />
                            }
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
                overrideOutput={codeSample[exampleState.viewCategory]}
            />
        </div>
    );
};

export {InputExamples};

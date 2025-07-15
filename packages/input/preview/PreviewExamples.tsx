import React, {Component, useRef, useState, useEffect} from 'react';
import {Input, SearchInput} from '../src';
import {Button, IconButton} from '@cmds/button';
import {SearchIcon, CloseIcon} from '@cmds/icon';
import {Select} from '@cmds/select';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';
import {Tooltip} from '@cmds/tooltip';
import {InfoIcon} from '@cmds/icon';

const InteractiveExample = ({controlState: exampleState}) => {
    const [searchTerm, setSearchTerm] = useState('');

    const searchInputExampleRef = useRef(null);

    const displayConnectRight: {[key: string]: any} = {
        'connectinput':
            <Input
                id="example-connect-right"
                label="suffix"
                hideLabel={true}
            />,
        'searchinput':
            <SearchInput
                id="example-connect-right"
                label="Search lists"
                onChange={() => {}}
            />,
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
        'select-error':
            <Select
                defaultValue=""
                label="Suffix"
                hideLabel={true}
                id="name-suffix"
                errorMessage="Please select an option"
                isInvalid={true}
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
            </Select>,
        'button': <Button id="example-input-connect-right">Submit</Button>,
    };

    const onClear = () => {
        return exampleState.hasCustomRef
            ? [
                setSearchTerm('test custom ref populate input onClear.'),
                searchInputExampleRef.current.focus(),
            ]
        : setSearchTerm('');
    }

    const getIcon = (isButton: boolean, icon: React.ReactNode) => {
        return isButton ? <IconButton onClick={() => console.log('button clicked')}>{icon}</IconButton> : icon
    }

    const getMaxLength = (isHidden: boolean) => {
        return isHidden ? 30 : 80;
    }

    const DefaultInput = () => (
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(1fr, 2)', gridGap: '1rem'}}>
        <Input
            id="example-input"
            label="Full name"
            onChange={() => {}}
            {...{
                counterPosition: exampleState.counterPosition,
                connectRight: displayConnectRight[exampleState.connectRight],
                required: exampleState.required,
                hideLabel: !exampleState.hasLabel,
                placeholder: exampleState.hasPlaceholder && 'Philip J. Fry',
                description:
                    exampleState.hasDescription && 'Supplying all given names is optional',
                descriptionAction:
                    exampleState.hasDescriptionAction && <Button appearance="link-secondary">Insert personalization</Button>,
                autoComplete: exampleState.hasAutoComplete ? 'on' : undefined,
                errorMessage: exampleState.isInvalid && 'Please fill in this field',
                disabled: exampleState.disabled,
                isInvalid: exampleState.isInvalid,
                isCounterVisible: (exampleState.isCounterVisible || exampleState.isCounterPreFilled) && !exampleState.isCounterHidden,
                maxLength: (exampleState.isCounterVisible || exampleState.isCounterPreFilled) && getMaxLength(exampleState.isCounterHidden),
                iconSlotLeft: exampleState.iconSlotLeft && getIcon(exampleState.isIconButton, <SearchIcon size="16" />),
                iconSlotRight: exampleState.iconSlotRight && getIcon(exampleState.isIconButton, <CloseIcon size="16" />),
                value: exampleState.isCounterPreFilled ? 'Give yourself a try' : undefined,
                labelSlot:exampleState.hasLabelSlot ? (
                    <Tooltip
                        id="colorpicker-label-tooltip"
                        position="top-center"
                        tooltipTriggerSlot={<InfoIcon size="small" />}
                        tooltipSlot={<div>Page background will only show if section backgrounds have transparency.</div>}
                    />
                    ) : undefined,
            }}
        />
        {exampleState.hasTwoInputs ? <Input
            id="example-input"
            label="Full name"
            onChange={() => {}}
            {...{
                counterPosition: exampleState.counterPosition,
                connectRight: displayConnectRight[exampleState.connectRight],
                required: exampleState.required,
                hideLabel: true,
                placeholder: exampleState.hasPlaceholder && 'Philip J. Fry',
                description:
                    exampleState.hasDescription && 'Supplying all given names is optional',
                descriptionAction:
                    exampleState.hasDescriptionAction && <Button appearance="link-secondary">Insert personalization</Button>,
                autoComplete: exampleState.hasAutoComplete ? 'on' : undefined,
                errorMessage: exampleState.isInvalid && 'Please fill in this field',
                disabled: exampleState.disabled,
                isInvalid: exampleState.isInvalid,
                isCounterVisible: (exampleState.isCounterVisible || exampleState.isCounterPreFilled) && !exampleState.isCounterHidden,
                maxLength: (exampleState.isCounterVisible || exampleState.isCounterPreFilled) && getMaxLength(exampleState.isCounterHidden),
                iconSlotLeft: exampleState.iconSlotLeft && getIcon(exampleState.isIconButton, <SearchIcon size="16" />),
                iconSlotRight: exampleState.iconSlotRight && getIcon(exampleState.isIconButton, <CloseIcon size="16" />),
                value: exampleState.isCounterPreFilled ? 'Give yourself a try' : undefined,
                labelSlot:exampleState.hasLabelSlot ? (
                    <Tooltip
                        id="colorpicker-label-tooltip"
                        position="top-center"
                        tooltipTriggerSlot={<InfoIcon size="small" />}
                        tooltipSlot={<div>Page background will only show if section backgrounds have transparency.</div>}
                    />
                    ) : undefined,
            }}
        /> : null}
        </div>
    );

    const RefInput = () => {
        const inputRef = React.createRef();

        useEffect(() => {
            if (!inputRef.current) {
return;
}

            console.log('ref', inputRef);
        });

        return (
            <div>
                <Input
                    id="example-input"
                    label="Full name"
                    ref={inputRef}
                />
                <div style={{marginTop: '16px'}}>
                    <Button size="small" appearance="outline" onClick={() => inputRef.current.focus()}>Focus the input</Button>
                </div>
            </div>
        );
    }

    const showInput = {
        'input': <DefaultInput />,
        'search-input':
            <SearchInput
                id="example-input"
                label={exampleState.hasCustomRef ? 'Custom ref test: Type something and clear the input' : 'Search lists'}
                onChange={(event: React.FormEvent<HTMLInputElement>) => {
                    const {value} = event.currentTarget;

                    setSearchTerm(value);
                }}
                onClear={onClear}
                onKeyPress={(e) => {
console.log('key press 🔑', e.currentTarget.value)
}}
                value={searchTerm}
                ref={exampleState.hasCustomRef ? searchInputExampleRef : undefined}
                {...{
                    hideLabel: !exampleState.showLabel,
                    connectRight: displayConnectRight[exampleState.connectRight],
                }}
            />,
        'input-ref': <RefInput />,
    }

    return (
        <div className={exampleState.hasTheme && 'c-preview-input-theme'} style={{width: '100%'}}>
            {showInput[exampleState.viewCategory]}
        </div>
    )
}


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
            {
                name: 'Input with ref',
                id: 'input-ref',
            },
        ],
    },
    {
        name: 'Counter position',
        id: 'counterPosition',
        type: 'union',
        values: [
            {
                name: 'Top',
                id: 'top',
            },
            {
                name: 'Bottom',
                id: 'bottom',
            },
        ],
    },
    {
        name: 'Connect right',
        viewCategories: ['input', 'search-input'],
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Input',
                id: 'connectinput',
            },
            {
                name: 'SearchInput component',
                id: 'searchinput',
            },
            {
                name: 'Select',
                id: 'select',
            },
            {
                name: 'Button',
                id: 'button',
            },
            {
                name: 'Select with error',
                id: 'select-error',
            },
        ],
    },
    {
        name: 'Description',
        viewCategories: ['input'],
        id: 'description',
        type: 'options',
        values: [
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Description action',
                id: 'hasDescriptionAction',
            },
        ],
    },
    {
        name: 'Counter',
        viewCategories: ['input'],
        id: 'counter',
        type: 'options',
        values: [
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
            {
                name: 'Pre-filled text',
                id: 'isCounterPreFilled',
            },
            {
                name: 'Counter hidden with maxLength 30',
                id: 'isCounterHidden',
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
                name: 'Autocomplete',
                id: 'hasAutoComplete',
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
                name: 'Two inputs horizontal',
                id: 'hasTwoInputs',
            },
            {
                name: 'Label slot',
                id: 'hasLabelSlot',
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
                name: 'Show label (hidden by default)',
                id: 'showLabel',
            },
            {
                name: 'Custom ref',
                id: 'hasCustomRef',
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
        name: 'Icon properties',
        viewCategories: ['input'],
        hideGroup: (exampleState) => {
            return !exampleState.iconSlotLeft && !exampleState.iconSlotRight
        },
        id: 'icon-properties',
        type: 'options',
        values: [
            {
                name: 'Use IconButton',
                id: 'isIconButton',
            },
        ],
    },
    {
        name: 'Theme',
        viewCategories: ['input', 'search-input'],
        id: 'theme',
        type: 'options',
        values: [
            {
                name: 'Custom theme',
                id: 'hasTheme',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'input',
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
        hasDescriptionAction: false,
        hasAutoComplete: false,
        hasCustomRef: false,
        counterPosition: 'bottom',
    },
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {examples};

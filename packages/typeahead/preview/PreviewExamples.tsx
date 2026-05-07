import React, {Component, useState, useEffect} from 'react';
import classNames from 'classnames';
import {Typeahead} from '../src/Typeahead';
import {components} from 'react-select';
import {Button} from '@cmds/button';
import {Checkbox} from '@cmds/checkbox';
import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import {Tooltip} from '@cmds/tooltip';
import {InfoIcon} from '@cmds/icon';
import {multiInteractiveExamples} from './MultiInteractiveExamples';
import {staticExamples} from './StaticExamples';

const associatedWords: {[key: string]: string} = {
    air: 'hawk',
    water: 'whale',
    land: 'wolf',
};

const customFilterLocation = (candidate, input) => {
    if (input) {
        return candidate.value.includes(input) || associatedWords[input] === candidate.value;
    }

    return true;
};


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
            {
                name: 'Input',
                id: 'input',
            },
            {
                name: 'Select',
                id: 'select',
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
                name: 'Labelslot',
                id: 'hasLabelSlot',
            },
            {
                name: 'Description',
                id: 'hasDescription',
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
            {
                name: 'Force open',
                id: 'isOpen',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Custom theme',
                id: 'custom',
            },
            {
                name: 'Dark ish theme',
                id: 'dark',
            },
        ],
    },
];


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


const CustomOption = (props, selected) => {
    return (
        <components.Option className="cmds-typeahead__choice-option" {...props}>
            <Checkbox
                name="names"
                id={props.value}
                checked={props.isSelected}
                type="checkbox"
                label={props.label}
            />
        </components.Option>
    );
};

const CustomMenuList = (props) => {
    return (
        <div>
            <Button
                id="groupbutton" onClick={() => {
                console.log('you clicked the button');
            }}>
                Click me
            </Button>
            <components.MenuList className="wat" {...props} />
        </div>
    );
}

const controlSetup = {
    controls,
    defaultState: {
        variant: 'default',
        connectRight: 'none',
        isMulti: false,
        hasLabel: true,
        hasLabelSlot: false,
        hasDescription: false,
        isDisabled: false,
        isInvalid: false,
        isNoOptionsTextVisible: true,
        hasCustomNoOptionsMessage: false,
        hasCustomCursor: false,
        theme: 'theme-none',
    },
}


const InteractiveExample = ({controlState: exampleState}) => {

    const customFilter = exampleState.variant === 'custom-filter' ? customFilterLocation : undefined;

    const connectRightOption: {[key: string]: any} = {
        button: <Button id="click">Click me</Button>,
        input: <Input label="Name" id="connectright-input" hideLabel={true} />,
        select:
            <Select id="connectright-select" hideLabel={true} label="Select a song" name="select-song">
                <option>The End of the World</option>
                <option>Ruler of My Heart</option>
                <option>This Would Make Me Happy</option>
            </Select>,
    };

    const renderedOptionsByVariant: {[key: string]: any} = {
        group: [
            {
                label: 'UI services',
                options: [
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                    {value: 'sam', label: 'Sam'},
                ],
            },
            {
                label: 'Design',
                options: [
                    {value: 'krystalyn', label: 'Krystalyn'},
                    {value: 'dan', label: 'Dan'},
                    {value: 'erika', label: 'Erika'},
                    {value: 'jocelyn', label: 'Jocelyn'},
                    {value: 'emma', label: 'Emma'},
                ],
            },
        ],
        'custom-filter': filterDataset,
        default: [
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
            {value: 'sam', label: 'Sam'},
        ],
    };

    const renderedOptions = renderedOptionsByVariant[exampleState.variant] || renderedOptionsByVariant.default;

    const componentList = {
        'custom-menulist': {MenuList: CustomMenuList},
        'custom-options': {Option: CustomOption},
    }

    const components = componentList[exampleState.variant] || undefined;

    const noOptionsMessageText = exampleState.hasCustomNoOptionsMessage ? 'No available options' : 'No options';
    const noOptionsMessage = exampleState.isNoOptionsTextVisible ? () => noOptionsMessageText : () => null;

    return (
        <div
            className={classNames({
                'c-preview-typeahead-theme': exampleState.theme === 'custom',
                'c-preview-typeahead-dark-theme': exampleState.theme === 'dark',
            })} style={{width: '100%'}}>
            <Typeahead
                id="Default"
                label="Default typeahead"
                description={exampleState.hasDescription ? `We like to type ahead` : undefined}
                hideLabel={!exampleState.hasLabel}
                menuIsOpen={exampleState.isOpen}
                labelSlot={exampleState.hasLabelSlot ? <Tooltip
                    id="colorpicker-label-tooltip"
                    position="top-center"
                    tooltipTriggerSlot={<InfoIcon size="small" />}
                    tooltipSlot={<div>Page background will only show if section backgrounds have transparency.</div>}
                    /> : undefined}
                onChange={(selected) => {
                    console.log('you selected', selected);
                }}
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
                styles={exampleState.hasCustomCursor
                    ? {
                        control: (typeaheadStyles) => ({
                            ...typeaheadStyles,
                            cursor: 'text',
                        }),
                    }
                : undefined}
            />
        </div>
    )
}


const examples = [
    {
        name: 'Default',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...multiInteractiveExamples,
    ...staticExamples,
];

export {examples};

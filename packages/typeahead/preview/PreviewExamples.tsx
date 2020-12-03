import React, {Component, useState, useEffect} from 'react';
import {Typeahead} from '../src/Typeahead';
import {components} from 'react-select';
import {AutoSuggestTypeahead} from '../src/AutoSuggestTypeahead';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import {Choice} from '@cmds/choice';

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

const customFilterTypeahead = () => (
    <Typeahead
        label="Custom Filter"
        id="customfilter"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        filterOption={customFilterLocation}
        options={[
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
        ]}
        placeholder="Select your name"
    />
);

const typeahead = () => (
    <Typeahead
        label="Default"
        id="default"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const prefixTextTypeahead = () => (
    <Typeahead
        label="Default"
        id="default"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
        prefixText="@"
        isNoOptionsTextVisible={false}
    />
);

const multiTypeahead = () => (
    <Typeahead
        label="Multiple"
        id="multi"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        isMulti={true}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const preloadedOptions = [
    {value: 'ryan', label: 'Ryan'},
    {value: 'chris', label: 'Chris'},
    {value: 'georgie', label: 'Georgie'},
]

const multiTypeaheadPreloaded = () => (
    <Typeahead
        label="Multiple"
        id="multi"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        isMulti={true}
        options={preloadedOptions}
        defaultValue={[preloadedOptions[1], preloadedOptions[2]]}
    />
);


const disabledTypeahead = () => (
    <Typeahead
        label="Disabled Typeahead"
        id="disabled"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        isDisabled={true}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const errorTypeahead = () => (
    <Typeahead
        label="Typeahead with error"
        id="error"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        errorMessage="Oh no no this is an error message"
        isInvalid={true}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const typeaheadConnectRightButton = () => (
    <Typeahead
        connectRight={
            <Button id="connect" onClick={() => {}}>
                Send
            </Button>
        }
        label="Default"
        id="default"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const typeaheadConnectRightInput = () => (
    <Typeahead
        connectRight={<Input label="blah" id="connect" hideLabel={true} />}
        label="Default"
        id="default"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const typeaheadConnectRightSelect = () => (
    <Typeahead
        connectRight={
            <Select id="connect" hideLabel={true} label="Select a song" name="select-song">
                <option>The End of the World</option>
                <option>Ruler of My Heart</option>
                <option>This Would Make Me Happy</option>
            </Select>
        }
        label="Default"
        id="default"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const typeaheadWithErrorConnectRightButton = () => (
    <Typeahead
        connectRight={
            <Button id="connect" onClick={() => {}}>
                Send
            </Button>
        }
        label="Typeahead with error and button"
        id="error"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        errorMessage="Oh no no this is an error message"
        isInvalid={true}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const longTypeahead = () => (
    <Typeahead
        label="Long"
        id="long"
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: '1', label: 'Across The Universe'},
            {value: '2', label: 'The Continuing Story of Bungalow Bill'},
            {value: '3', label: 'Sexy Sadie'},
            {value: '4', label: 'Please Please Me'},
            {value: '5', label: 'I Saw Her Standing There'},
            {value: '6', label: 'Yesterday'},
            {value: '7', label: 'You’ve Got To Hide Your Love Away'},
            {value: '8', label: 'Eleanor Rigby'},
            {value: '9', label: 'While My Guitar Gently Weeps'},
            {value: '10', label: 'I Am The Walrus'},
            {value: '11', label: 'Glass Onion'},
            {value: '12', label: 'Yellow Submarine'},
            {value: '13', label: 'Dig A Pony'},
            {value: '14', label: 'Drive My Car'},
            {value: '15', label: 'Something'},
            {value: '16', label: 'When I’m Sixty-Four'},
            {value: '17', label: 'Lucy In The Sky With Diamonds'},
            {value: '18', label: 'Her Majesty'},
            {value: '19', label: 'Maxwell’s Silver Hammer'},
            {value: '20', label: 'Revolution'},
            {value: '21', label: 'Michelle'},
            {value: '22', label: 'In My Life'},
            {value: '23', label: 'Octopus’ Garden'},
            {value: '24', label: 'Norwegian Wood'},
            {value: '25', label: 'Ob-La-Di, Ob-La-Da'},
            {value: '26', label: 'Penny Lane'},
            {value: '27', label: 'Strawberry Fields Forever'},
            {value: '28', label: 'Let It Be'},
            {value: '29', label: 'The Long And Winding Road'},
            {value: '30', label: 'The Fool On The Hill'},
            {value: '31', label: 'Baby, You’re A Rich Man'},
            {value: '32', label: 'Ticket To Ride'},
            {value: '33', label: 'Fixing A Hole'},
            {value: '34', label: 'Help!'},
            {value: '35', label: 'Paperback Writer'},
            {value: '36', label: 'A Hard Day’s Night'},
            {value: '37', label: 'Twist and Shout'},
            {value: '38', label: 'Do You Want To Know A Secret'},
            {value: '39', label: 'Baby It’s You'},
        ]}
        placeholder="Select your favourite Beatles song"
    />
);

const autoSuggestCreateable = () => {
    const [selectValue, setValue] = useState('');

    const validateValue = (val) => {
        return val === 'invalid' ? false : true;
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setValue('re-rendered value');
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <p>Enter 'invalid' to test invalid input</p>
            <AutoSuggestTypeahead
                id="invalid"
                isCreateable={true}
                options={[
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ]}
                label="Default label"
                defaultValue={selectValue}
                filterOption={() => true}
                isValidNewOption={validateValue}
                prefixText="@"
                onBlur={(e) => console.log('onBlur triggered', e)}
                onFocus={() => console.log('onFocus triggered')}
                onInputChange={(value: string) => {
                    console.log('you typed', value);
                }}
                onChange={(value: string) => {
                    console.log('you selected', value);
                }}
            />
        </div>
    );
};

const group = () => (
    <Typeahead
        label="Default"
        id="default"
        menuIsOpen={true}
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {
                value: 'georgie', label: 'Georgie',
            },
            {
                label: 'Wat',
                options: [
                    {value: 'r', label: 'Ryan'},
            {value: 'c', label: 'Chris'},
            {
                value: 'g', label: 'Georgie',
            },
                ],
            },
        ]}
        placeholder="Select your name"
    />
);


const Option = (props) => {
    return (<components.Option className="cmds-typeahead__choice-option" {...props}>
        <Choice
            name="names" onChange={() => {
            console.log('clicked!');
        }} id={props.value} checked={props.isSelected} type="checkbox" label={props.label} />
    </components.Option>);
};

const checkboxTypeahead = () => (
    <Typeahead
        label="Default"
        id="default"
        closeMenuOnSelect={false}
        isMulti
        menuIsOpen={true}
        components={{Option}}
        hideSelectedOptions={false}
        backspaceRemovesValue={false}
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);

const ButtonOption = (props) => {

    return (<components.Option className="cmds-typeahead__custom-option" {...props}>
        {props.label}
    </components.Option>);
}

const WtfGroup = (props) => {
    return (
        <div>
            <Button
                id="groupbutton" onClick={() => {
                console.log('you clicked the button');
            }}>Yep</Button>
    <components.MenuList className="wat" {...props}>

    </components.MenuList>
    </div>)
}


const buttonTypeahead = () => (
    <Typeahead
        label="Default"
        id="default"
        closeMenuOnSelect={false}
        isMulti
        // menuIsOpen={false}
        components={{Option: ButtonOption, MenuList: WtfGroup}}
        hideSelectedOptions={false}
        backspaceRemovesValue={false}
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: 'ryan', label: 'Ryan'},
                {value: 'chris', label: 'Chris'},
                {value: 'georgie', label: 'Georgie'},
        ]}
        placeholder="Select your name"
    />
);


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
            }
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


const CustomOption = (props) => {
    return (<components.Option className="cmds-typeahead__choice-option" {...props}>
        <Choice
            name="names" onChange={() => {
            console.log('clicked!');
        }} id={props.value} checked={props.isSelected} type="checkbox" label={props.label} />
    </components.Option>);
};

const CustomMenuList = (props) => {
    return (
        <div>
            <Button
                id="groupbutton" onClick={() => {
                console.log('you clicked the button');
            }}>Click me</Button>
                <components.MenuList className="wat" {...props} />
            </div>)
}

const controlSetup = {
    controls,
    defaultState: {
        variant: 'default',
        connectRight: 'none',
        isMulti: false,
        hasLabel: true,
        isDisabled: false,
        isInvalid: false,
        isNoOptionsTextVisible: true,
    }
}


const InteractiveExample = ({controlState: exampleState}) => {
    
    const customFilter = exampleState.variant === 'custom-filter' ? customFilterLocation : undefined;

    const connectRightType: {[key: string]: any} = {
        button: `<Button id="click">Click me</Button>`,
    };

    const connectRightOption: {[key: string]: any} = {
        button: <Button id="click">Click me</Button>,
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
    }

    const components = componentList[exampleState.variant] || undefined;

    return (
        <div style={{width: '100%'}}>
            <Typeahead
                id="Default"
                label="Default typeahead"
                hideLabel={!exampleState.hasLabel}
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
                isNoOptionsTextVisible={exampleState.isNoOptionsTextVisible}
            />
        </div>
    )
}


const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Default typeahead',
        component: typeahead,
    },
    {
        name: 'Disabled typeahead',
        component: disabledTypeahead,
    },
    {
        name: 'Typeahead with many options',
        component: longTypeahead,
    },
    {
        name: 'Multi typeahead',
        component: multiTypeahead,
        category: 'Multi',
    },
    {
        name: 'Multi typeahead preloaded',
        component: multiTypeaheadPreloaded,
        category: 'Multi',
    },
    {
        name: 'Typeahead with error message',
        component: errorTypeahead,
    },
    {
        name: 'Typeahead custom filter',
        component: customFilterTypeahead,
    },
    {
        name: 'Typeahead with prefix text',
        component: prefixTextTypeahead,
    },
    {
        name: 'With Button',
        category: 'connectRight',
        component: typeaheadConnectRightButton,
    },
    {
        name: 'With Input',
        category: 'connectRight',
        component: typeaheadConnectRightInput,
    },
    {
        name: 'With Select',
        category: 'connectRight',
        component: typeaheadConnectRightSelect,
    },
    {
        name: 'With error and Button',
        category: 'connectRight',
        component: typeaheadWithErrorConnectRightButton,
    },
    {
        name: 'AutosuggestCreateable',
        category: 'AutoSuggest',
        component: autoSuggestCreateable,
    },
    {
        name: 'Group',
        category: 'Group',
        component: group,
    },
    {
        name: 'Checkbox list',
        category: 'Custom',
        component: checkboxTypeahead,
    },
    {
        name: 'Button option',
        category: 'Custom',
        component: buttonTypeahead,
    },
];

export {examples};

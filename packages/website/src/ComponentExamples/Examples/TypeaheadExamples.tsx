import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';

import {Typeahead} from '@cmds/typeahead';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const largeDataset = [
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
];

const filterDataset = [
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
]

const associatedWords = {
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

interface ComponentProps {
    [key: string]: any;
}

const TypeaheadExamplePreview = ({componentProps}: ComponentProps) => {
    const [value, setValue] = useState('');

    const {componentStyle, defaultValue, connectRight, hasLabel, hasPlaceholder} = componentProps;

    const setInputValue = () => {
        return setValue('');
    }

    return (
        <React.Fragment>
            {componentStyle === 'default' && (
                <Typeahead
                    {...componentProps}
                    id="typeahead-example"
                    label="Name"
                    placeholder={hasPlaceholder && 'Select a name'}
                    data={[
                        {value: 'ryan', label: 'Ryan'},
                        {value: 'chris', label: 'Chris'},
                        {value: 'georgie', label: 'Georgie'},
                    ]}
                    defaultValue={defaultValue && 'Ryan'}
                    connectRight={connectRight === 'button' && (
                        <Button id="save" onClick={() => {}}>Save</Button>
                    )}
                    hideLabel={!hasLabel}
                    errorMessage="Please select an option"
                    onChange={(selected) => {
                        console.log('you selected', selected);
                    }}
                />
            )}
            {componentStyle === 'multi' && (
                <Typeahead
                    {...componentProps}
                    id="typeahead-example"
                    label="Song choice"
                    placeholder={hasPlaceholder && 'Select a song'}
                    data={largeDataset}
                    isMulti={true}
                    defaultValue={defaultValue && 'Glass Onion'}
                    connectRight={connectRight === 'button' && (
                        <Button id="save" onClick={() => {}}>Save</Button>
                    )}
                    hideLabel={!hasLabel}
                    errorMessage="Please select an option"
                    onChange={(selected) => {
                        console.log('you selected', selected);
                    }}
                />
            )}
            {componentStyle === 'custom-filter' && (
                <Typeahead
                    {...componentProps}
                    id="typeahead-example"
                    label="Animal name"
                    placeholder={hasPlaceholder && 'Select... type “land”, “water”, or “air” for associated terms'}
                    data={filterDataset}
                    defaultValue={defaultValue && 'Hawk'}
                    allowNewText={true}
                    customFilter={customFilterLocation}
                    connectRight={connectRight === 'button' && (
                        <Button id="save" onClick={() => {}}>Save</Button>
                    )}
                    hideLabel={!hasLabel}
                    errorMessage="Please select an option"
                    onChange={(selected) => {
                        console.log('you selected', selected);
                    }}
                />
            )}
            {componentStyle === 'large' && (
                <Typeahead
                    {...componentProps}
                    id="typeahead-example"
                    label="Song choice"
                    placeholder={hasPlaceholder && 'Select a song'}
                    data={largeDataset}
                    defaultValue={defaultValue && 'Glass Onion'}
                    connectRight={connectRight === 'button' && (
                        <Button id="save" onClick={() => {}}>Save</Button>
                    )}
                    hideLabel={!hasLabel}
                    errorMessage="Please select an option"
                    onChange={(selected) => {
                        console.log('you selected', selected);
                    }}
                />
            )}
            {componentStyle === 'prefix-text' && (
                <Typeahead
                    {...componentProps}
                    id="typeahead-example"
                    label="Domain"
                    placeholder={hasPlaceholder && 'Select your domain'}
                    prefixText="@"
                    data={[
                        {value: 'campaignmonitor', label: 'campaignmonitor.com'},
                        {value: 'campmon', label: 'campmon.com'},
                        {value: 'devcamp', label: 'devcamp.club'},
                    ]}
                    defaultValue={defaultValue && 'devcamp.club'}
                    connectRight={connectRight === 'button' && (
                        <Button id="save" onClick={() => {}}>Save</Button>
                    )}
                    hideLabel={!hasLabel}
                    errorMessage="Please select an option"
                    onChange={(selected) => {
                        console.log('you selected', selected);
                    }}
                />
            )}
        </React.Fragment>
    );
}

const TypeaheadExamples = () => (
    <React.Fragment>
        <InteractiveExample
            id="typeahead"
            hasDisclaimer={true}
            disclaimerText="* You may need to interact with the component to see this change."
            defaultProps={
                {
                    componentStyle: 'default',
                    connectRight: 'none',
                    defaultValue: false,
                    hasLabel: true,
                    hasPlaceholder: true,
                }
            }
            attributesData={
                {
                    'Typeahead style *': [
                        {
                            type: 'choice',
                            propName: 'componentStyle',
                            value: 'default',
                            displayName: 'Default',
                        },
                        {
                            type: 'choice',
                            propName: 'componentStyle',
                            value: 'prefix-text',
                            displayName: 'With prefix text',
                        },
                        {
                            type: 'choice',
                            propName: 'componentStyle',
                            value: 'multi',
                            displayName: 'Multi-select',
                        },
                        {
                            type: 'choice',
                            propName: 'componentStyle',
                            value: 'custom-filter',
                            displayName: 'With custom filter (associated words)',
                        },
                        {
                            type: 'choice',
                            propName: 'componentStyle',
                            value: 'large',
                            displayName: 'Large data set',
                        },
                    ],
                    'Attributes': [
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
                            propName: 'defaultValue',
                            value: false,
                            displayName: 'Set default value',
                        },
                        {
                            type: 'boolean',
                            propName: 'hideNoOptions',
                            value: false,
                            displayName: 'Hide “No options” *',
                        },
                        {
                            type: 'boolean',
                            propName: 'isInvalid',
                            value: false,
                            displayName: 'Error state',
                        },
                        {
                            type: 'boolean',
                            propName: 'isDisabled',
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
                            value: 'button',
                            displayName: 'Button',
                        },
                    ],
                }
            }
            component={(componentProps) => <TypeaheadExamplePreview {...componentProps} />}
            code={
`<Typeahead
    id="Default"
    label="Default typeahead"
    hideLabel={false}
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    data={[
        {value: 'ryan', label: 'Ryan'},
        {value: 'chris', label: 'Chris'},
        {value: 'georgie', label: 'Georgie'},
    ]}
    placeholder="Select your name"
    connectRight={ // add a button
        <Button
            id="save"
            onClick={() => {}}
        >
            Save
        </Button>
    }
    isMulti={true} // allow multiple select
/>

// Add your own custom filter
<Typeahead
    label="Custom filter"
    id="Custom filter"
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    customFilter={(candidate, input) => {

    const associatedWords = {
        air: 'hawk',
        water: 'whale',
        land: 'wolf',
    };

    if (input) {
        return candidate.value.includes(input) || associatedWords[input] === candidate.value;
    }

    return true;
}}
    data={[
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
    placeholder="Select an animal or land/water/air"
    allowNewText={true} // allow new values to be typed
/>`
            }
        />
    </React.Fragment>
);

export {TypeaheadExamples};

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

const preloadedOptions = [
    {value: 'ryan', label: 'Ryan'},
    {value: 'chris', label: 'Chris'},
    {value: 'georgie', label: 'Georgie'},
]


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

export const staticExamples = [
    {
        name: 'Typeahead with many options',
        component: longTypeahead,
    },
    {
        name: 'AutosuggestCreateable',
        category: 'AutoSuggest',
        component: autoSuggestCreateable,
    },
];

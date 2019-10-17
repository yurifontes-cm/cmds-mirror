import React from 'react';
import {Typeahead} from '@cmds/typeahead';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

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

const TypeaheadExamples = () => (
    <React.Fragment>
        <Spacing insideVerticalSize="small">
            <Spacing childrenSize="base">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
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
                            />
                            <p className="doc-small-text">Default Typeahead</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                id="Multi"
                                label="Color of wallpaper"
                                hideLabel={false}
                                onChange={(selected) => {
                                    console.log('you selected', selected);
                                }}
                                isMulti={true}
                                data={[
                                    {value: 'red', label: 'Red'},
                                    {value: 'orange', label: 'Orange'},
                                    {value: 'yellow', label: 'Yellow'},
                                    {value: 'green', label: 'Green'},
                                    {value: 'blue', label: 'Blue'},
                                    {value: 'indigo', label: 'Indigo'},
                                    {value: 'violet', label: 'Violet'},
                                ]}
                                placeholder="One of the seven colors of the rainbow"
                            />
                            <p className="doc-small-text">Multi typeahead</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                id="Disabled"
                                label="Name"
                                hideLabel={false}
                                isDisabled={true}
                                onChange={(selected) => {
                                    console.log('you selected', selected);
                                }}
                                data={[
                                    {value: 'ryan', label: 'Ryan'},
                                    {value: 'chris', label: 'Chris'},
                                    {value: 'georgie', label: 'Georgie'},
                                ]}
                                placeholder="Select your name"
                            />
                            <p className="doc-small-text">Disabled typeahead</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                id="Long"
                                label="Long typeahead"
                                hideLabel={true}
                                onChange={(selected) => {
                                    console.log('you selected', selected);
                                }}
                                data={[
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
                            <p className="doc-small-text">Long typeahead with label hidden</p>
                        </Spacing>
                    </div>
                </div>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                id="Error"
                                label="Main meal"
                                hideLabel={false}
                                isInvalid={true}
                                errorMessage="Please make sure you select an option"
                                onChange={(selected) => {
                                    console.log('you selected', selected);
                                }}
                                data={[
                                    {value: 'potatoes', label: 'Potatoes'},
                                    {value: 'meatpie', label: 'Meat pie'},
                                    {value: 'sausageroll', label: 'Sausage roll'},
                                    {value: 'quiche', label: 'Quiche lorraine'},
                                ]}
                                placeholder="Choose a meal"
                            />
                            <p className="doc-small-text">Typeahead with error</p>
                        </Spacing>
                    </div>
                </div>

                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <Spacing childrenSize="base">
                            <Typeahead
                                label="Custom filter"
                                id="customfilter"
                                onChange={(selected) => {
                                    console.log('you selected', selected);
                                }}
                                customFilter={customFilterLocation}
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
                                placeholder="Select your name"
                            />
                            <p className="doc-small-text">Typeahead with custom Filter</p>
                        </Spacing>
                    </div>
                </div>

                <CodeBlock>
                    {`<Typeahead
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
/>

<Typeahead
    id="Multi"
    label="Color of wallpaper"
    hideLabel={false}
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    isMulti={true}
    data={[
        {value: 'red', label: 'Red'},
        {value: 'orange', label: 'Orange'},
        {value: 'yellow', label: 'Yellow'},
        {value: 'green', label: 'Green'},
        {value: 'blue', label: 'Blue'},
        {value: 'indigo', label: 'Indigo'},
        {value: 'violet', label: 'Violet'},
    ]}
    placeholder="One of the seven colors of the rainbow"
/>

<Typeahead
    id="Disabled"
    label="Name"
    hideLabel={false}
    isDisabled={true}
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    data={[
        {value: 'ryan', label: 'Ryan'},
        {value: 'chris', label: 'Chris'},
        {value: 'georgie', label: 'Georgie'},
    ]}
    placeholder="Select your name"
/>

<Typeahead
    id="Long"
    label="Long typeahead"
    hideLabel={true}
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    data={[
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

<Typeahead
    id="Error"
    label="Main meal"
    hideLabel={false}
    isInvalid={true}
    errorMessage="Please make sure you select an option"
    onChange={(selected) => {
        console.log('you selected', selected);
    }}
    data={[
        {value: 'potatoes', label: 'Potatoes'},
        {value: 'meatpie', label: 'Meat pie'},
        {value: 'sausageroll', label: 'Sausage roll'},
        {value: 'quiche', label: 'Quiche lorraine'},
    ]}
    placeholder="Choose a meal"
/>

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
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TypeaheadExamples};

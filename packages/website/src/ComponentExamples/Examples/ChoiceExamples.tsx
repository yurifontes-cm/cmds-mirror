import React, {Component, useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {Choice, ChoiceGroup} from '@cmds/choice';

interface ChoiceExamplePreviewWrapperProps {
    children: React.ReactNode;
}

interface ChoiceExamplePreviewWrapperState {
    checked: string;
}

class ChoiceExamplePreviewWrapper extends Component<ChoiceExamplePreviewWrapperProps, ChoiceExamplePreviewWrapperState> {
    constructor(props) {
        super(props);
        this.state = {
            checked: '2',
        };
    }

    onChange = (activeCheckboxes) => {
        for (const key in activeCheckboxes) {
            activeCheckboxes[key];
        }
    }

    toggleCheck = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                checked: key
            };
        });
    };

    render() {
        const {children: render} = this.props;

        const {
            checked,
        } = this.state;

        return render({
            onChange: this.onChange,
            toggleCheck: this.toggleCheck,
            checked,
        });
    }
}

interface ComponentProps {
    [key: string]: any;
}

const ChoiceExamplePreview = ({componentProps}: ComponentProps) => {
    const {appearance, type} = componentProps;

    const [currentChoice, setChoice] = useState('');

    return (
        <ChoiceExamplePreviewWrapper>
            {({toggleCheck, checked}) => {

                const onChange = (value) => {
                    if (type === 'radio') {
                        return () => {setChoice(value)}
                    }
                    if (type === 'checkbox') {
                        return toggleCheck(value);
                    }
                }

                return (
                    <React.Fragment>
                        {type !== 'checkbox-group' ? (
                            <React.Fragment>
                                {(appearance === 'panel' || appearance === 'compact-panel') ? (
                                    <React.Fragment>
                                        <Choice
                                            id="1"
                                            checked={(type === 'radio') ? currentChoice === '1' : undefined}
                                            onChange={onChange('1')}
                                            heading="Christopher Wright"
                                            label="Avocado enthusiast"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="2"
                                            checked={(type === 'radio') ? currentChoice === '2' : undefined}
                                            onChange={onChange('2')}
                                            heading="Mitchell Busby"
                                            label="He doesn’t even go here!"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="3"
                                            checked={(type === 'radio') ? currentChoice === '3' : undefined}
                                            onChange={onChange('3')}
                                            heading="David Bowie"
                                            label="Musician, deceased"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="4"
                                            checked={(type === 'radio') ? currentChoice === '4' : undefined}
                                            onChange={onChange('4')}
                                            heading="Carly Rae Jepsen"
                                            label="Musician"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <Choice
                                            id="1"
                                            checked={(type === 'radio') ? currentChoice === '1' : undefined}
                                            onChange={onChange('1')}
                                            label="Ur Life One Night"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="2"
                                            checked={(type === 'radio') ? currentChoice === '2' : undefined}
                                            onChange={onChange('2')}
                                            label="Can’t Keep Checking My Phone"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="3"
                                            checked={(type === 'radio') ? currentChoice === '3' : undefined}
                                            onChange={onChange('3')}
                                            label="Extreme Wealth and Casual Cruelty"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="4"
                                            checked={(type === 'radio') ? currentChoice === '4' : undefined}
                                            onChange={onChange('4')}
                                            label="The World Is Crowded"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                    </React.Fragment>
                                )}
                            </React.Fragment>
                        ) : (
                            <ChoiceGroup
                                id="parent1"
                                label="Supposedly unique foods"
                                onChange={() => {
                                    onChange;
                                }}>
                                <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
                                <Choice type="checkbox" id="child2" label="Green eggs" defaultChecked={true} />
                                <Choice type="checkbox" id="child3" label="Ham" />
                                <Choice
                                    type="checkbox"
                                    id="child4"
                                    label="Proscuitto Chilli Eggs"
                                    defaultChecked={true}
                                />
                                <Choice type="checkbox" id="child5" label="Vegan Matcha Bowl" defaultChecked={true} />
                                <Choice type="checkbox" id="child6" label="Tonkotsu Ramen" />
                                <Choice
                                    type="checkbox"
                                    id="child7"
                                    label="Passionfruit and Mango Smoothie"
                                    defaultChecked={true}
                                />
                                <Choice type="checkbox" id="child8" label="Spaghetti carbonara" />
                                <Choice type="checkbox" id="child9" label="Supreme pizza" defaultChecked={true} />
                                <Choice type="checkbox" id="child10" label="Nasi goreng" defaultChecked={true} />
                            </ChoiceGroup>
                        )}
                    </React.Fragment>
                );
            }}
        </ChoiceExamplePreviewWrapper>
    );
}

const ChoiceExamples = () => {
    return (
        <InteractiveExample
            id="choice"
            defaultProps={
                {
                    appearance: 'none',
                    type: 'radio',
                }
            }
            attributesData={
                {
                    'Appearance': [
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'none',
                            displayName: 'None',
                            disabledByProps: {
                                type: ['checkbox-group']
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'list',
                            displayName: 'List',
                            disabledByProps: {
                                type: ['radio', 'checkbox-group'],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'panel',
                            displayName: 'Panel',
                            disabledByProps: {
                                type: ['checkbox-group']
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'compact-panel',
                            displayName: 'Compact panel',
                            disabledByProps: {
                                type: ['checkbox-group']
                            }
                        },
                    ],
                    'Type': [
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'radio',
                            displayName: 'Radio',
                            disabledByProps: {
                                appearance: ['list']
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'checkbox',
                            displayName: 'Checkbox',
                        },
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'checkbox-group',
                            displayName: 'Checkbox group',
                        },
                    ],
                }
            }
            component={(componentProps) => <ChoiceExamplePreview {...componentProps} />}
            code={`// Radio group
const [currentChoice, setChoice] = useState('');
return (
    <form>
        <Choice
            checked={currentChoice === '1'}
            onChange={() => {setChoice('1')}}
            id="songs_1"
            label="Island in the Sun 🌴"
            name="songs"
        />
        <Choice
            checked={currentChoice === '2'}
            onChange={() => {setChoice('2')}}
            id="songs_2"
            label="Video Killed the Radio Star 📼"
            name="songs"
        />
        <Choice
            checked={currentChoice === '3'}
            onChange={() => {setChoice('3')}}
            id="songs_3"
            label="Lightning Crashes 🌩"
            name="songs"
        />
        <Choice
            checked={currentChoice === '4'}
            onChange={() => {setChoice('4')}}
            id="songs_4"
            label="The Ballad of John and Yoko 🎶"
            name="songs"
        />
    </form>
);

// Checkbox with state container
<StateContainer>
    {({handleCheckboxChange, checked}) => {
        return (
            <form>
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Ur Life One Night"
                    id="checkbox-1"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Can’t Keep Checking My Phone"
                    id="checkbox-2"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="Extreme Wealth and Casual Cruelty"
                    id="checkbox-3"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    type="checkbox"
                    name="checkboxes"
                    label="The World Is Crowded"
                    id="checkbox-4"
                    onChange={handleCheckboxChange}
                />
            </form>
        );
    }}
</StateContainer>

// Indeterminate checkbox group using <CheckboxGroup />
<ChoiceGroup
    id="parent1"
    label="Supposedly unique foods"
    onChange={this.onChange}
>
    <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
    <Choice type="checkbox" id="child2" label="Green eggs" defaultChecked={true} />
    <Choice type="checkbox" id="child3" label="Ham" />
    <Choice type="checkbox" id="child4" label="Proscuitto Chilli Eggs" defaultChecked={true} />
    <Choice type="checkbox" id="child5" label="Vegan Matcha Bowl" defaultChecked={true} />
    <Choice type="checkbox" id="child6" label="Tonkotsu Ramen" />
    <Choice type="checkbox" id="child7" label="Passionfruit and Mango Smoothie" defaultChecked={true} />
    <Choice type="checkbox" id="child8" label="Spaghetti carbonara" />
    <Choice type="checkbox" id="child9" label="Supreme pizza" defaultChecked={true} />
    <Choice type="checkbox" id="child10" label="Nasi goreng" defaultChecked={true} />
</ChoiceGroup>
<ChoiceGroup
    id="parent2"
    label="Drinks"
    onChange={this.onChange}
>
    <Choice type="checkbox" id="child11" label="Slurm" />
    <Choice type="checkbox" id="child12" label="Coca Cola" />
    <Choice type="checkbox" id="child13" label="Boba" defaultChecked={true} />
</ChoiceGroup>`}
        />
    );
}

export {ChoiceExamples};

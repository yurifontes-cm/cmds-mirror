import React, {Component, useState} from 'react';
import {Choice, ChoiceGroup} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

class StateContainer extends Component {
    constructor() {
        super();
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

const ChoiceExamples = () => {

    const [currentChoice, setChoice] = useState('');

    return (
        <React.Fragment>
            <Spacing childrenSize="base">
                <h3 className="doc-h3">Radio group</h3>
                <StateContainer>
                    {() => (
                        <form>
                            <Choice
                                checked={currentChoice === '1'}
                                onChange={() => {
                                    setChoice('1');
                                }}
                                id="songs-pre-selected_1"
                                label="Island in the Sun 🌴"
                                name="songs-pre-selected"
                            />
                            <Choice
                                checked={currentChoice === '2'}
                                onChange={() => {
                                    setChoice('2');
                                }}
                                id="songs-pre-selected_2"
                                label="Video Killed the Radio Star 📼"
                                name="songs-pre-selected"
                            />
                            <Choice
                                checked={currentChoice === '3'}
                                onChange={() => {
                                    setChoice('3');
                                }}
                                id="songs-pre-selected_3"
                                label="Lightning Crashes 🌩"
                                name="songs-pre-selected"
                            />
                            <Choice
                                checked={currentChoice === '4'}
                                onChange={() => {
                                    setChoice('4');
                                }}
                                id="songs-pre-selected_4"
                                label="The Ballad of John and Yoko 🎶"
                                name="songs-pre-selected"
                            />
                        </form>
                    )}
                </StateContainer>
                <CodeBlock>
                    {`const [currentChoice, setChoice] = useState('');
return (<form>
        <Choice
            checked={currentChoice === '1'}
            onChange={() => {setChoice('1')}}
            id="songs-pre-selected_1"
            label="Island in the Sun 🌴"
            name="songs-pre-selected"
        />
        <Choice
            checked={currentChoice === '2'}
            onChange={() => {setChoice('2')}}
            id="songs-pre-selected_2"
            label="Video Killed the Radio Star 📼"
            name="songs-pre-selected"
        />
        <Choice
            checked={currentChoice === '3'}
            onChange={() => {setChoice('3')}}
            id="songs-pre-selected_3"
            label="Lightning Crashes 🌩"
            name="songs-pre-selected"
        />
        <Choice
            checked={currentChoice === '4'}
            onChange={() => {setChoice('4')}}
            id="songs-pre-selected_4"
            label="The Ballad of John and Yoko 🎶"
            name="songs-pre-selected"
        />
    </form>);`}
                </CodeBlock>
                <h3 className="doc-h3">Checkbox group</h3>
                <StateContainer>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div>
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
                            </div>
                        );
                    }}
                </StateContainer>
                <CodeBlock>
                    {`<StateContainer>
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
</StateContainer>`}
                </CodeBlock>
                <h3 className="doc-h3">Choice radio group with panel appearance</h3>
                <StateContainer>
                    {({toggleCheck, checked}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--gutter-v">
                                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        checked={checked === 'one'}
                                        label="Musician, deceased"
                                        name="radio-panel"
                                        heading="David Bowie"
                                        id="panel-1"
                                        onChange={toggleCheck('one')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        checked={checked === 'two'}
                                        defaultChecked={true}
                                        name="radio-panel"
                                        label="I Bet That You Look Good on the Dancefloor"
                                        id="panel-2"
                                        onChange={toggleCheck('two')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        checked={checked === 'three'}
                                        label="Avocado enthusiast"
                                        name="radio-panel"
                                        heading="Christopher Wright"
                                        id="panel-3"
                                        onChange={toggleCheck('three')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        checked={checked === 'four'}
                                        label="That green rubbery dude"
                                        name="radio-panel"
                                        heading="Gumbo"
                                        id="panel-4"
                                        onChange={toggleCheck('four')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        checked={checked === 'five'}
                                        label="He doesn’t even go here!"
                                        name="radio-panel"
                                        heading="Mitchell Busby"
                                        id="panel-5"
                                        onChange={toggleCheck('five')}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StateContainer>
                <CodeBlock>
                    {`<StateContainer>
    {({toggleCheck, checked}) => {
        return (
            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--gutter-v">
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={checked === 'one'}
                        label="Musician, deceased"
                        name="radio-panel"
                        heading="David Bowie"
                        id="panel-1"
                        onChange={toggleCheck('one')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={checked === 'two'}
                        defaultChecked={true}
                        name="radio-panel"
                        label="I Bet That You Look Good on the Dancefloor"
                        id="panel-2"
                        onChange={toggleCheck('two')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={checked === 'three'}
                        label="Avocado enthusiast"
                        name="radio-panel"
                        heading="Christopher Wright"
                        id="panel-3"
                        onChange={toggleCheck('three')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={checked === 'four'}
                        label="That green rubbery dude"
                        name="radio-panel"
                        heading="Gumbo"
                        id="panel-4"
                        onChange={toggleCheck('four')}
                    />
                </div>
                <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                    <Choice
                        appearance="panel"
                        checked={checked === 'five'}
                        label="He doesn’t even go here!"
                        name="radio-panel"
                        heading="Mitchell Busby"
                        id="panel-5"
                        onChange={toggleCheck('five')}
                    />
                </div>
            </div>
        );
    }}
</StateContainer>`}
                </CodeBlock>
                <h3 className="doc-h3">Choice radio group with compact panel appearance</h3>
                <StateContainer>
                    {({toggleCheck, checked}) => {
                        return (
                            <Spacing childrenSize="small">
                                <Choice
                                    appearance="compact-panel"
                                    checked={checked === 'compact-one'}
                                    heading="1 – 10"
                                    name="radio-compact-panel"
                                    label="That is small"
                                    id="compact-panel-1"
                                    onChange={toggleCheck('compact-one')}
                                />
                                <Choice
                                    appearance="compact-panel"
                                    checked={checked === 'compact-two'}
                                    name="radio-compact-panel"
                                    label="11 - 100"
                                    id="compact-panel-2"
                                    onChange={toggleCheck('compact-two')}
                                />
                                <Choice
                                    appearance="compact-panel"
                                    checked={checked === 'compact-three'}
                                    name="radio-compact-panel"
                                    label="101 - 1,000"
                                    id="compact-panel-3"
                                    onChange={toggleCheck('compact-three')}
                                />
                                <Choice
                                    appearance="compact-panel"
                                    checked={checked === 'compact-four'}
                                    heading="1,000+ "
                                    name="radio-compact-panel"
                                    label="Quite a lot"
                                    id="compact-panel-4"
                                    onChange={toggleCheck('compact-four')}
                                />
                            </Spacing>
                        );
                    }}
                </StateContainer>
                <CodeBlock>
                    {`<StateContainer>
    {({toggleCheck, checked}) => {
        return (
            <Spacing childrenSize="small">
                <Choice
                    appearance="compact-panel"
                    checked={checked === 'compact-one'}
                    heading="1 – 10"
                    name="radio-compact-panel"
                    label="That is small"
                    id="compact-panel-1"
                    onChange={toggleCheck('compact-one')}
                />
                <Choice
                    appearance="compact-panel"
                    checked={checked === 'compact-two'}
                    name="radio-compact-panel"
                    label="11 - 100"
                    id="compact-panel-2"
                    onChange={toggleCheck('compact-two')}
                />
                <Choice
                    appearance="compact-panel"
                    checked={checked === 'compact-three'}
                    name="radio-compact-panel"
                    label="101 - 1,000"
                    id="compact-panel-3"
                    onChange={toggleCheck('compact-three')}
                />
                <Choice
                    appearance="compact-panel"
                    checked={checked === 'compact-four'}
                    heading="1,000+ "
                    name="radio-compact-panel"
                    label="Quite a lot"
                    id="compact-panel-4"
                    onChange={toggleCheck('compact-four')}
                />
            </Spacing>
        );
    }}
</StateContainer>`}
                </CodeBlock>
                <h3 className="doc-h3">Choice checkbox group with compact panel appearance</h3>
                <StateContainer>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <Spacing childrenSize="small">
                                <Choice
                                    appearance="compact-panel"
                                    type="checkbox"
                                    name="checkbox-compact-panel"
                                    label="Blueberry bonanza"
                                    id="checkbox-compact-panel-1"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="compact-panel"
                                    type="checkbox"
                                    name="checkbox-compact-panel"
                                    label="Go go grape"
                                    id="checkbox-compact-panel-2"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="compact-panel"
                                    type="checkbox"
                                    name="checkbox-compact-panel"
                                    label="Poached peach and pear"
                                    id="checkbox-compact-panel-3"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="compact-panel"
                                    type="checkbox"
                                    name="checkbox-compact-panel"
                                    label="Succulent sherbet strawberry"
                                    id="checkbox-compact-panel-4"
                                    onChange={handleCheckboxChange}
                                />
                            </Spacing>
                        );
                    }}
                </StateContainer>
                <CodeBlock>
                    {`<StateContainer>
    {({handleCheckboxChange, checkbox}) => {
        return (
            <Spacing childrenSize="small">
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Blueberry bonanza"
                    id="checkbox-compact-panel-1"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Go go grape"
                    id="checkbox-compact-panel-2"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Poached peach and pear"
                    id="checkbox-compact-panel-3"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="compact-panel"
                    type="checkbox"
                    name="checkbox-compact-panel"
                    label="Succulent sherbet strawberry"
                    id="checkbox-compact-panel-4"
                    onChange={handleCheckboxChange}
                />
            </Spacing>
        );
    }}
</StateContainer>`}
                </CodeBlock>
                <h3 className="doc-h3">Choice checkbox group with list appearance</h3>
                <StateContainer>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div>
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Multi-Love"
                                    id="choice-1"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Like Acid Rain"
                                    id="choice-2"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Ur Life One Night"
                                    id="choice-3"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Can’t Keep Checking My Phone"
                                    id="choice-4"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Extreme Wealth and Casual Cruelty"
                                    id="choice-5"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="The World Is Crowded"
                                    id="choice-6"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Stage or Screen"
                                    id="choice-7"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Necessary Evil"
                                    id="choice-8"
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Puzzles"
                                    id="choice-9"
                                    onChange={handleCheckboxChange}
                                />
                            </div>
                        );
                    }}
                </StateContainer>
                <CodeBlock>
                    {`<StateContainer>
    {({handleCheckboxChange, checkbox}) => {
        return (
            <div>
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Multi-Love"
                    id="choice-1"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Like Acid Rain"
                    id="choice-2"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Ur Life One Night"
                    id="choice-3"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Can’t Keep Checking My Phone"
                    id="choice-4"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Extreme Wealth and Casual Cruelty"
                    id="choice-5"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="The World Is Crowded"
                    id="choice-6"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Stage or Screen"
                    id="choice-7"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Necessary Evil"
                    id="choice-8"
                    onChange={handleCheckboxChange}
                />
                <Choice
                    appearance="list"
                    type="checkbox"
                    name="storyCheckList"
                    label="Puzzles"
                    id="choice-9"
                    onChange={handleCheckboxChange}
                />
            </div>
        );
    }}
</StateContainer>`}
                </CodeBlock>
                <h3 className="doc-h3">Choice checkbox group with indeterminate state</h3>
                <StateContainer>
                    {(onChange) => (
                        <React.Fragment>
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
                        </React.Fragment>
                    )}
                </StateContainer>
                <CodeBlock>
                    {`<ChoiceGroup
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
                </CodeBlock>
            </Spacing>
        </React.Fragment>
    );
}

export {ChoiceExamples};

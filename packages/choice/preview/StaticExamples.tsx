import React, {Component, PureComponent, useState} from 'react';

import {Choice, ChoiceGroup} from '../src';
import uuid from 'uuid';
import {Spacing} from '@cmds/spacing';
import {AddIcon} from '@cmds/icon';
import {ThemeSwitcher} from '@cmds/theme-switcher';
import {Input} from '@cmds/input';
import classNames from 'classnames';
import './Preview.scss';

const StoryOuter = ({children}) => <div className="story-outer">{children}</div>;

const CheckboxOuter = ({children}) => <div className="checkbox-outer">{children}</div>;

interface RenderProps {
    radioKey: string | null;
    checkbox: {};
    toggleRadio: (radioKey: string) => (event: React.FormEvent<HTMLInputElement>) => void;
    handleCheckboxChange: (event: React.FormEvent<HTMLInputElement>) => void;
}

type RenderCallback = (args: RenderProps) => JSX.Element;

type State = {
    radioKey: null | string;
    checkbox: {};
};

interface Props {
    children: RenderCallback;
}

class StatePanel extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            radioKey: null,
            checkbox: {},
            checked: '2',
        };
    }

    toggleRadio = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                checked: key,
            };
        });
    };

    handleCheckboxChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {target} = event;
        const value = target.checked;
        const {name} = target;

        this.setState({
            checkbox: {
                [name]: value,
            },
        });
    };

    render() {
        const {children: render} = this.props;
        const {radioKey, checkbox, checked} = this.state;

        return render({
            radioKey,
            checkbox,
            checked,
            toggleRadio: this.toggleRadio,
            handleCheckboxChange: this.handleCheckboxChange,
        });
    }
}

interface StatefulProps {}

type StatefulState = {
    codename: null | string;
};

// eslint-disable-next-line react/no-multi-comp
class StatefulChoicePanelGroup extends Component<StatefulProps, StatefulState> {
    constructor(props) {
        super(props);
        this.state = {
            codename: null,
        };
    }
    render() {
        const {codename} = this.state;

        return (
            <div>
                {['alpha', 'bravo', 'charlie'].map((el) => {
                    return (
                        <Choice
                            checked={el === codename}
                            name="foo"
                            label={el}
                            id={el}
                            key={el}
                            onChange={(evt) => {
                                const {currentTarget} = evt;

                                return this.setState({codename: currentTarget.id});
                            }}
                            type="radio"
                            appearance="panel"
                        />
                    );
                })}
            </div>
        );
    }
}

class ChoiceGroupContainer extends Component {
    constructor(props) {
        super(props);

        this.state = {
            counter: 0,
        };
    }

    onChange = (activeCheckboxes) => {
        let counter = 0;

        for (const key in activeCheckboxes) {
            activeCheckboxes[key] && counter++;
        }

        this.setState(() => ({
            counter,
        }));
    };

    render() {
        const {counter} = this.state;

        return (
            <Spacing type="children" size="large">
                <div>
                    <ChoiceGroup id="parent1" label="Supposedly unique foods" onChange={this.onChange}>
                        <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
                        <Choice type="checkbox" id="child2" label="Green eggs" defaultChecked={true} />
                        <Choice type="checkbox" id="child3" label="Ham" />
                        <Choice type="checkbox" id="child4" label="Proscuitto Chilli Eggs" defaultChecked={true} />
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
                    <ChoiceGroup id="parent2" label="Drinks" onChange={this.onChange}>
                        <Choice type="checkbox" id="child11" label="Slurm" />
                        <Choice type="checkbox" id="child12" label="Coca Cola" />
                        <Choice type="checkbox" id="child13" label="Boba" defaultChecked={true} />
                    </ChoiceGroup>
                </div>
                <p>Count {counter}</p>
            </Spacing>
        );
    }
}

class IndeterminateContainer extends Component {
    render() {
        return (
            <Spacing type="children" size="large">
                <div>
                    <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
                    <Choice type="checkbox" id="child2" label="Green eggs" isIndeterminate={true} />
                    <Choice type="checkbox" id="child3" label="Ham" />
                </div>
            </Spacing>
        );
    }
}

const ChoiceInGrid = () => {
    const [checkedItems, setCheckedItems] = useState(['1']);

    const onToggleCheckbox = (id: string) => {};

    return (
        <div
            style={{
                // is fine if we use grid
                display: 'grid',
                gridGap: '0.5rem 1rem',
                gridTemplateColumns: '1fr 1fr',
                // display: 'flex',
                // flexWrap: 'wrap',
            }}>
            {/* <div style={{flexGrow: 1, width: '200px'}}> */}
            <Choice
                checked={checkedItems.includes('1')}
                name="choice-examples"
                id="example-choice1"
                onChange={(event) => {
                    onToggleCheckbox('1');
                }}
                label="Send one or more emails to welcome new subscribers when they sign up"
                type="checkbox"
                appearance="panel"
                heading="Subscriber joins the list"
            />
            {/* </div>
                <div style={{flexGrow: 1, width: '200px'}}> */}
            <Choice
                checked={checkedItems.includes('2')}
                name="choice-examples"
                id="example-choice2"
                onChange={(event) => {
                    onToggleCheckbox('2');
                }}
                label="Trigger this journey when a subscriber is added to the segment for the first time"
                type="checkbox"
                appearance="panel"
                heading="Subscriber enters a segment"
            />
            {/* </div>
                <div style={{flexGrow: 1, width: '200px'}}> */}

            <Choice
                checked={checkedItems.includes('3')}
                name="choice-examples"
                id="example-choice3"
                onChange={(event) => {
                    onToggleCheckbox('3');
                }}
                label="Trigger this journey when a subscriber no longer meets the rules of this segment"
                type="checkbox"
                appearance="panel"
                heading="Subscriber exits a segment"
            />
            {/* </div> */}

            <Choice
                checked={checkedItems.includes('4')}
                name="choice-examples"
                id="example-choice4"
                onChange={(event) => {
                    onToggleCheckbox('4');
                }}
                label="Trigger this journey based on a subscriber's date field"
                type="checkbox"
                appearance="panel"
                heading="A date"
            />
            {/* <div style={{flexGrow: 1, width: '200px'}}> */}

            <Choice
                checked={checkedItems.includes('5')}
                name="choice-examples"
                id="example-choice5"
                onChange={(event) => {
                    onToggleCheckbox('5');
                }}
                label="Trigger this journey based on the anniversary of a subscriber's date field"
                type="checkbox"
                appearance="panel"
                heading="An anniversary of a date"
            />
            {/* </div> */}
        </div>
    );
};

const ChoiceNested = () => {
    const [topCategory, setTopCategory] = useState('1');

    const [inputText, setInputText] = useState('');

    return (
        <div
            style={{
                display: 'grid',
                gridGap: '0.25rem 0.5rem',
                gridTemplateColumns: '1fr',
            }}>
            <div>
                <Choice
                    checked={topCategory === '1'}
                    name="top-category"
                    id="example-choice1"
                    onChange={(event) => {
                        setTopCategory('1');
                    }}
                    label="Campaigns tagged as"
                    type="radio"
                    appearance="none"
                />

                {topCategory === '1' ? (
                    <div style={{display: 'grid', paddingLeft: '1.5rem'}}>
                        <Input
                            label="Some label"
                            hideLabel={true}
                            id="topCategoryDetail"
                            onChange={(e) => {
                                setInputText(e.currentTarget.value);
                            }}
                            value={inputText}
                        />
                    </div>
                ) : null}
            </div>
            <div>
                <Choice
                    checked={topCategory === '2'}
                    name="top-category"
                    id="example-choice2"
                    onChange={(event) => {
                        setTopCategory('2');
                    }}
                    label="Trigger this journey when a subscriber is added to the segment for the first time"
                    type="radio"
                    appearance="none"
                />
            </div>
        </div>
    );
};

export const staticExamples = [
    {
        name: 'Choice nested',
        category: 'Nested',
        component: ChoiceNested,
    },
    {
        name: 'Choice in grid',
        category: 'Layout',
        component: ChoiceInGrid,
    },

    {
        name: 'Envelope bridge Radio',
        category: 'Themed',
        component: () => {
            return (
                <ThemeSwitcher theme="envelope-bridge">
                    <StatePanel>
                        {({toggleRadio, checked}) => (
                            <form>
                                <Choice
                                    checked={checked === '1'}
                                    onChange={toggleRadio('1')}
                                    id="songs-pre-selected_1"
                                    label="Island in the Sun 🌴"
                                    name="songs-pre-selected"
                                />
                                <Choice
                                    autoFocus={true}
                                    checked={checked === '2'}
                                    onChange={toggleRadio('2')}
                                    id="songs-pre-selected_2"
                                    label="Video Killed the Radio Star 📼"
                                    name="songs-pre-selected"
                                />
                                <Choice
                                    checked={checked === '3'}
                                    onChange={toggleRadio('3')}
                                    id="songs-pre-selected_3"
                                    label="Lightning Crashes 🌩"
                                    name="songs-pre-selected"
                                />
                                <Choice
                                    checked={checked === '4'}
                                    onChange={toggleRadio('4')}
                                    id="songs-pre-selected_4"
                                    label="The Ballad of John and Yoko 🎶"
                                    name="songs-pre-selected"
                                />
                            </form>
                        )}
                    </StatePanel>
                </ThemeSwitcher>
            );
        },
    },
    {
        name: 'Envelope bridge Checkbox',
        category: 'Themed',
        component: () => {
            return (
                <ThemeSwitcher theme="envelope-bridge">
                    <StatePanel>
                        {({handleCheckboxChange, checkbox}) => (
                            <form>
                                <Choice
                                    type="checkbox"
                                    onChange={handleCheckboxChange}
                                    id="songs-pre-selected_1"
                                    label="Island in the Sun 🌴"
                                    name="songs-pre-selected"
                                    defaultChecked={true}
                                />
                                <Choice
                                    type="checkbox"
                                    onChange={handleCheckboxChange}
                                    id="songs-pre-selected_2"
                                    label="Video Killed the Radio Star 📼"
                                    name="songs-pre-selected"
                                />
                                <Choice
                                    type="checkbox"
                                    onChange={handleCheckboxChange}
                                    id="songs-pre-selected_3"
                                    label="Lightning Crashes 🌩"
                                    name="songs-pre-selected"
                                />
                                <Choice
                                    type="checkbox"
                                    onChange={handleCheckboxChange}
                                    id="songs-pre-selected_4"
                                    label="The Ballad of John and Yoko 🎶"
                                    name="songs-pre-selected"
                                />
                            </form>
                        )}
                    </StatePanel>
                </ThemeSwitcher>
            );
        },
    },
    {
        name: 'Default',
        category: 'Radio',
        component: () => (
            <StatePanel>
                {({toggleRadio, checked}) => (
                    <form>
                        <Choice
                            checked={checked === '1'}
                            onChange={toggleRadio('1')}
                            id="songs-pre-selected_1"
                            label="Island in the Sun 🌴"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '2'}
                            onChange={toggleRadio('2')}
                            id="songs-pre-selected_2"
                            label="Video Killed the Radio Star 📼"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '3'}
                            onChange={toggleRadio('3')}
                            id="songs-pre-selected_3"
                            label="Lightning Crashes 🌩 green eggs and ham green eggs and ham green eggs and ham green eggs and ham green eggs and ham green eggs and ham green eggs and ham "
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '4'}
                            onChange={toggleRadio('4')}
                            id="songs-pre-selected_4"
                            label="The Ballad of John and Yoko 🎶 ur life one night ur life one night ur life one night ur life one night ur life one night ur life one night"
                            name="songs-pre-selected"
                        />
                    </form>
                )}
            </StatePanel>
        ),
    },
    {
        name: 'Disabled options',
        category: 'Radio',
        component: () => (
            <StatePanel>
                {({toggleRadio, checked}) => (
                    <form>
                        <Choice
                            checked={checked === '1'}
                            disabled={true}
                            onChange={toggleRadio('1')}
                            id="songs-pre-selected_1"
                            label="Island in the Sun 🌴"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '2'}
                            disabled={true}
                            onChange={toggleRadio('2')}
                            id="songs-pre-selected_2"
                            label="Video Killed the Radio Star 📼"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '3'}
                            disabled={true}
                            onChange={toggleRadio('3')}
                            id="songs-pre-selected_3"
                            label="Lightning Crashes 🌩"
                            name="songs-pre-selected"
                        />
                        <Choice
                            checked={checked === '4'}
                            disabled={true}
                            onChange={toggleRadio('4')}
                            id="songs-pre-selected_4"
                            label="The Ballad of John and Yoko 🎶"
                            name="songs-pre-selected"
                        />
                    </form>
                )}
            </StatePanel>
        ),
    },
    {
        name: 'Panel',
        category: 'Radio',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, checked}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '1'}
                                        label="Musician, deceased"
                                        name="radio-panel"
                                        heading="David Bowie"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('1')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '2'}
                                        name="radio-panel"
                                        label="I Bet That You Look Good on the Dancefloor"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('2')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '3'}
                                        label="Avocado enthusiast"
                                        name="radio-panel"
                                        heading="Christopher Wright"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('3')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '4'}
                                        label="That green rubbery dude"
                                        name="radio-panel"
                                        heading="Gumbo"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('4')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        id="five"
                                        checked={checked === '5'}
                                        label="He doesn’t even go here!"
                                        name="radio-panel"
                                        heading="Mitchell Busby"
                                        onChange={toggleRadio('5')}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'Radio',
        category: 'Base panel',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');

            return (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr 1fr',
                        gridGap: '8px',
                    }}>
                    <div>
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Reuse"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '1'}
                            label={
                                <div className="c-design-email-options__label">
                                    <div className="c-design-email-options__icon" />
                                    <h2 className="c-design-email-options__title">Reuse</h2>
                                    <p className="c-design-email-options__description cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
                                    </p>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-1'}
                            onChange={() => {
                                setCheckedItem('1');
                            }}
                        />
                    </div>
                    <div>
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Template"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '2'}
                            label={
                                <div className="c-design-email-options__label">
                                    <div className="c-design-email-options__icon" />
                                    <h2 className="c-design-email-options__title">Template</h2>
                                    <p className="c-design-email-options__description cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
                                    </p>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-2'}
                            onChange={() => {
                                setCheckedItem('2');
                            }}
                        />
                    </div>
                    <div>
                        <Choice
                            appearance="base-panel"
                            ariaLabel="HTML"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '3'}
                            label={
                                <div className="c-design-email-options__label">
                                    <div className="c-design-email-options__icon" />
                                    <h2 className="c-design-email-options__title">HTML</h2>
                                    <p className="c-design-email-options__description cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
                                    </p>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-3'}
                            onChange={() => {
                                setCheckedItem('3');
                            }}
                        />
                    </div>
                </div>
            );
        },
    },
    {
        name: 'Checkbox',
        category: 'Base panel',
        component: () => {
            const [checkedItems, setCheckedItems] = useState([]);

            const toggleItem = (id: string) => {
                if (checkedItems.includes(id)) {
                    setCheckedItems(
                        checkedItems.filter((item) => {
                            return item !== id;
                        })
                    );
                } else {
                    setCheckedItems(checkedItems.concat(id));
                }
            };

            return (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr 1fr',
                        gridGap: '8px',
                    }}>
                    <div>
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Templates"
                            type="checkbox"
                            checked={checkedItems.includes('1')}
                            label={
                                <div className="c-design-email-options__label">
                                    <div className="c-design-email-options__icon" />
                                    <h2 className="c-design-email-options__title">Templates</h2>
                                    <p className="c-design-email-options__description cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
                                    </p>
                                </div>
                            }
                            name="check-panel"
                            id={'yep-1'}
                            onChange={() => {
                                toggleItem('1');
                            }}
                        />
                    </div>
                    <div>
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Import HTML"
                            type="checkbox"
                            checked={checkedItems.includes('2')}
                            label={
                                <div className="c-design-email-options__label">
                                    <div className="c-design-email-options__icon" />
                                    <h2 className="c-design-email-options__title">Import HTML</h2>
                                    <p className="c-design-email-options__description cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
                                    </p>
                                </div>
                            }
                            name="check-panel"
                            id={'yep-2'}
                            onChange={() => {
                                toggleItem('2');
                            }}
                        />
                    </div>
                    <div>
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Reuse a past email"
                            type="checkbox"
                            checked={checkedItems.includes('3')}
                            label={
                                <div className="c-design-email-options__label">
                                    <div className="c-design-email-options__icon" />
                                    <h2 className="c-design-email-options__title">Reuse a past email</h2>
                                    <p className="c-design-email-options__description cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
                                    </p>
                                </div>
                            }
                            name="check-panel"
                            id={'yep-3'}
                            onChange={() => {
                                toggleItem('3');
                            }}
                        />
                    </div>
                </div>
            );
        },
    },
    {
        name: 'Panel with disabled options',
        category: 'Radio',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, checked}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '1'}
                                        disabled={true}
                                        label="Musician, deceased"
                                        name="radio-panel-variant"
                                        heading="David Bowie"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('1')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '2'}
                                        defaultChecked={true}
                                        name="radio-panel-variant"
                                        label="I Bet That You Look Good on the Dancefloor"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('2')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '3'}
                                        disabled={true}
                                        label="Avocado enthusiast"
                                        name="radio-panel-variant"
                                        heading="Christopher Wright"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('3')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={checked === '4'}
                                        disabled={true}
                                        label="That green rubbery dude"
                                        name="radio-panel-variant"
                                        heading="Gumbo"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('4')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        id="five"
                                        checked={checked === '5'}
                                        disabled={true}
                                        label="He doesn’t even go here!"
                                        name="radio-panel-variant"
                                        heading="Mitchell Busby"
                                        onChange={toggleRadio('5')}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'Compact panel',
        category: 'Radio',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, checked}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '1'}
                                        heading="1 – 10"
                                        name="story"
                                        label="That is small"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('1')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '2'}
                                        name="story"
                                        label="11 - 100"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('2')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '3'}
                                        name="story"
                                        label="101 - 1,000"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('3')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '4'}
                                        heading="1,000+ "
                                        name="story"
                                        label="Quite a lot"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('4')}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'Compact panel; hidden labels',
        category: 'Radio',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, checked}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '1'}
                                        heading="1 – 10"
                                        name="story"
                                        label="That is small"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('1')}
                                        hideLabel={true}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '2'}
                                        name="story"
                                        heading="11 - 100"
                                        label="Somewhat small"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('2')}
                                        hideLabel={true}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '3'}
                                        name="story"
                                        heading="101 - 1,000"
                                        label="Moderate"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('3')}
                                        hideLabel={true}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={checked === '4'}
                                        heading="1,000+ "
                                        name="story"
                                        label="Quite a lot"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('4')}
                                        hideLabel={true}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'Stateful panel',
        category: 'Radio',
        component: () => (
            <StoryOuter>
                <StatefulChoicePanelGroup />
            </StoryOuter>
        ),
    },
    {
        name: 'Default',
        category: 'Checkbox',
        component: () => (
            <CheckboxOuter>
                <StatePanel>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div>
                                <Choice
                                    type="checkbox"
                                    name="storyCheck"
                                    label="Ur Life One Night"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                    defaultChecked={true}
                                />
                                <Choice
                                    type="checkbox"
                                    name="storyCheck"
                                    label="Can’t Keep Checking My Phone"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    type="checkbox"
                                    name="storyCheck"
                                    label="Extreme Wealth and Casual Cruelty"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    type="checkbox"
                                    name="storyCheck"
                                    label="The World Is Crowded"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                            </div>
                        );
                    }}
                </StatePanel>
            </CheckboxOuter>
        ),
    },
    {
        name: 'Panel',
        category: 'Checkbox',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="checkbox"
                                        heading="1 – 10"
                                        name="storyOne"
                                        label="That is small"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="checkbox"
                                        name="storyTwo"
                                        label="11 - 100"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="checkbox"
                                        name="storyThree"
                                        label="101 - 1,000"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="checkbox"
                                        heading="1,000+ "
                                        name="storyFour"
                                        label="Quite a lot"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'Compact panel',
        category: 'Checkbox',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="checkbox"
                                        heading="1 – 10"
                                        name="storyOne"
                                        label="That is small"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="checkbox"
                                        name="storyTwo"
                                        label="11 - 100"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="checkbox"
                                        name="storyThree"
                                        label="101 - 1,000"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="checkbox"
                                        heading="1,000+ "
                                        name="storyFour"
                                        label="Quite a lot"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'Compact panel checkbox visible',
        category: 'Checkbox',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        isCheckboxVisible={true}
                                        appearance="compact-panel"
                                        type="checkbox"
                                        label="1 – 10"
                                        name="storyOne"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        isCheckboxVisible={true}
                                        appearance="compact-panel"
                                        type="checkbox"
                                        name="storyTwo"
                                        label="11 - 100"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        isCheckboxVisible={true}
                                        appearance="compact-panel"
                                        type="checkbox"
                                        name="storyThree"
                                        label="101 - 1,000"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        isCheckboxVisible={true}
                                        appearance="compact-panel"
                                        type="checkbox"
                                        label="1,000+ "
                                        name="storyFour"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        isCheckboxVisible={true}
                                        appearance="compact-panel"
                                        type="checkbox"
                                        heading="Chocolate Mudcake"
                                        label="Something with a heading"
                                        name="storyFive"
                                        id={uuid.v4()}
                                        onChange={handleCheckboxChange}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        ),
    },
    {
        name: 'List appearance',
        category: 'Checkbox',
        component: () => (
            <StatePanel>
                {({handleCheckboxChange, checkbox}) => {
                    return (
                        <div>
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Multi-Love"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Like Acid Rain"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Ur Life One Night"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Can’t Keep Checking My Phone"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Extreme Wealth and Casual Cruelty"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="The World Is Crowded"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Stage or Screen"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Necessary Evil"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                            <Choice
                                appearance="list"
                                type="checkbox"
                                name="storyCheckList"
                                label="Puzzles"
                                id={uuid.v4()}
                                onChange={handleCheckboxChange}
                            />
                        </div>
                    );
                }}
            </StatePanel>
        ),
    },
    {
        name: 'Custom CSS - Branded Templates - Template selection',
        category: 'Base panel',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');
            const [hasImageLoaded, setHasImageLoaded] = useState(false);

            return (
                <div
                    className="c-preview-template"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr 1fr',
                        gridGap: '8px',
                    }}>
                    <div className="c-choice-wrapper">
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Reuse"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '1'}
                            label={
                                <div
                                    className={classNames({
                                        'c-branded-template-template__label': true,
                                        'is-template-checked': checkedItem === '1',
                                    })}>
                                    <img
                                        className={classNames({
                                            'cmds-g-hidden': !hasImageLoaded,
                                        })}
                                        alt={'Template 1'}
                                        src={
                                            'https://img.createsend1.com/static/ts/i/62/D77/AB0/62D77AB0-620x760.jpg?0110062042'
                                        }
                                        onLoad={() => setHasImageLoaded(true)}
                                        onError={() => {
                                            console.log('error');
                                        }}
                                    />
                                    <div className="c-branded-template-template__info-panel">
                                        <h3 className="cmds-subtitle">{'Template 1'}</h3>
                                    </div>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-1'}
                            onChange={() => {
                                setCheckedItem('1');
                            }}
                        />
                    </div>
                    <div className="c-choice-wrapper">
                        <Choice
                            appearance="base-panel"
                            ariaLabel="Template"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '2'}
                            label={
                                <div
                                    className={classNames({
                                        'c-branded-template-template__label': true,
                                        'is-template-checked': checkedItem === '2',
                                    })}>
                                    <img
                                        className={classNames({
                                            'cmds-g-hidden': !hasImageLoaded,
                                        })}
                                        alt={'Template 2'}
                                        src={
                                            'https://img.createsend1.com/static/ts/i/DA/6B1/DD5/DA6B1DD5-620x760.jpg?0110062041'
                                        }
                                        onLoad={() => setHasImageLoaded(true)}
                                        onError={() => {
                                            console.log('error');
                                        }}
                                    />
                                    <div className="c-branded-template-template__info-panel">
                                        <h3 className="cmds-subtitle">{'Template 2'}</h3>
                                    </div>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-2'}
                            onChange={() => {
                                setCheckedItem('2');
                            }}
                        />
                    </div>
                    <div className="c-choice-wrapper">
                        <Choice
                            appearance="base-panel"
                            ariaLabel="HTML"
                            type="radio"
                            disabled={false}
                            checked={checkedItem === '3'}
                            label={
                                <div
                                    className={classNames({
                                        'c-branded-template-template__label': true,
                                        'is-template-checked': checkedItem === '3',
                                    })}>
                                    <img
                                        className={classNames({
                                            'cmds-g-hidden': !hasImageLoaded,
                                        })}
                                        alt={'Template 3'}
                                        src={
                                            'https://img.createsend1.com/static/ts/i/3A/B46/AE6/3AB46AE6-620x760.jpg?0110062042'
                                        }
                                        onLoad={() => setHasImageLoaded(true)}
                                        onError={() => {
                                            console.log('error');
                                        }}
                                    />
                                    <div className="c-branded-template-template__info-panel">
                                        <h3 className="cmds-subtitle">{'Template 3'}</h3>
                                    </div>
                                </div>
                            }
                            name="radio-panel"
                            id={'radio-3'}
                            onChange={() => {
                                setCheckedItem('3');
                            }}
                        />
                    </div>
                </div>
            );
        },
    },
    {
        name: 'List with long items',
        category: 'Checkbox',
        component: () => (
            <CheckboxOuter>
                <StatePanel>
                    {({handleCheckboxChange, checkbox}) => {
                        return (
                            <div>
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Multi-Love checked into my heart and trashed it like a hotel room, who is your god? Where is she? She wants me to bury me in Austin under Uchiko"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Like Acid Rain Jesus doesn’t know my name, he charge me fifty bucks a gram"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Ur Life One Night if she’d fallen in love, first blood, you didn’t notice, it’s not love it’s a close call, you poor thing"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Can’t Keep Checking My Phone Aurora Borealis me for her for real it’s lust the love can’t be heard above"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Extreme Wealth and Casual Cruelty"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="The World Is Crowded did your doctor prescribe me for what ails you"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Stage or Screen actor but never for stage or screen in a cauldron of crime did she want him or want to be him?"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Necessary Evil transform into the animal you need to fly from a destiny infested with chemicals"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                                <Choice
                                    appearance="list"
                                    type="checkbox"
                                    name="storyCheckList"
                                    label="Puzzles"
                                    id={uuid.v4()}
                                    onChange={handleCheckboxChange}
                                />
                            </div>
                        );
                    }}
                </StatePanel>
            </CheckboxOuter>
        ),
    },
    {
        name: 'Custom CSS - Branded Templates - Logo selection',
        category: 'Base panel',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');
            const [hasImageLoaded, setHasImageLoaded] = useState(false);
            const [isCustomLogo, setIsSetCustomLogo] = useState(false);

            return (
                <div
                    className="c-preview-logo"
                    style={{
                        display: 'flex',
                        height: '5rem',
                        gap: '8px',
                    }}>
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Reuse"
                        type="radio"
                        disabled={false}
                        {...(isCustomLogo ? {checked: false} : {checked: checkedItem === '1'})}
                        label={
                            <div
                                className={classNames({
                                    'c-branded-template-logo__label': true,
                                    'is-landscape': true,
                                })}>
                                <img
                                    alt={`Logo choice 1`}
                                    className="c-branded-template__logo"
                                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                                />
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-1'}
                        onChange={() => {
                            setCheckedItem('1');
                            setIsSetCustomLogo(false);
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Template"
                        type="radio"
                        disabled={false}
                        {...(isCustomLogo ? {checked: false} : {checked: checkedItem === '2'})}
                        label={
                            <div
                                className={classNames({
                                    'c-branded-template-logo__label': true,
                                })}>
                                <img
                                    alt={`Logo choice 1`}
                                    className="c-branded-template-logo__logo"
                                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                                />
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-2'}
                        onChange={() => {
                            setCheckedItem('2');
                            setIsSetCustomLogo(false);
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="HTML"
                        type="radio"
                        disabled={false}
                        checked={isCustomLogo}
                        label={
                            <div
                                className={classNames({
                                    'c-branded-template-logo__label': true,
                                    'c-branded-templates-logo__custom-choice-label': !isCustomLogo,
                                    'is-landscape': !isCustomLogo,
                                })}>
                                {isCustomLogo ? (
                                    <React.Fragment>
                                        <img
                                            alt={`Uploaded logo`}
                                            className="c-branded-template-logo__logo"
                                            src="https://images.unsplash.com/photo-1553835973-dec43bfddbeb?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                                        />
                                    </React.Fragment>
                                ) : (
                                    <AddIcon color="#8e9aad" size="16" />
                                )}
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-3'}
                        onChange={() => {
                            setCheckedItem('3');
                            setIsSetCustomLogo(true);
                        }}
                    />
                </div>
            );
        },
    },

    {
        name: 'Custom CSS - Branded Templates - Colour selection',
        category: 'Base panel',
        component: () => {
            const [checkedItem, setCheckedItem] = useState('');

            return (
                <div
                    className="c-preview-color"
                    style={{
                        display: 'flex',
                        height: '5rem',
                        gap: '8px',
                    }}>
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Reuse"
                        type="radio"
                        disabled={false}
                        checked={checkedItem === '1'}
                        label={
                            <div className="c-branded-templates-color__label" style={{backgroundColor: '#ed6f3e'}}>
                                <p className="c-branded-templates-color__label-color">ED6f3E</p>
                                <p className="c-branded-templates-color__label-text">Aa</p>
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-1'}
                        onChange={() => {
                            setCheckedItem('1');
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Template"
                        type="radio"
                        disabled={false}
                        checked={checkedItem === '2'}
                        label={
                            <div className="c-branded-templates-color__label" style={{backgroundColor: '#3ec4ed'}}>
                                <p className="c-branded-templates-color__label-color">3EC4ED</p>
                                <p className="c-branded-templates-color__label-text">Aa</p>
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-2'}
                        onChange={() => {
                            setCheckedItem('2');
                        }}
                    />
                    <Choice
                        appearance="base-panel"
                        ariaLabel="Template"
                        type="radio"
                        disabled={false}
                        checked={checkedItem === '3'}
                        label={
                            <div className="c-branded-templates-color__label" style={{backgroundColor: '#63D455'}}>
                                <p className="c-branded-templates-color__label-color">63D455</p>
                                <p className="c-branded-templates-color__label-text">Aa</p>
                            </div>
                        }
                        name="radio-panel"
                        id={'radio-3'}
                        onChange={() => {
                            setCheckedItem('3');
                        }}
                    />
                </div>
            );
        },
    },
    {
        name: 'Indeterminate checkbox',
        category: 'Choice group',
        component: () => <ChoiceGroupContainer />,
    },
    {
        name: 'Indeterminate checkbox only',
        category: 'Checkbox',
        component: () => <IndeterminateContainer />,
    },
];

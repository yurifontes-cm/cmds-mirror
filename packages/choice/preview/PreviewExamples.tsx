import React, {Component} from 'react';

import {Choice} from '../src';
import uuid from 'uuid';
import styled from 'styled-components';

const StoryOuter = styled.div`
    margin: 50px auto;
    width: 50%;

    > div > div {
        margin: 5px;
    }
`;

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
        };
    }

    toggleRadio = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                radioKey: key,
            };
        });
    };

    handleCheckboxChange = (event: React.FormEvent<HTMLInputElement>) => {
        const target = event.target;
        const value = target.checked;
        const name = target.name;

        this.setState({
            checkbox: {
                [name]: value,
            },
        });
    };

    render() {
        const {children: render} = this.props;
        const {radioKey, checkbox} = this.state;

        return render({
            radioKey,
            checkbox,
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

const examples = [
    {
        name: 'Group',
        component: () => (
            <form>
                <Choice type="radio" id="songs_1" label="Island in the Sun 🌴" name="songs" />
                <Choice type="radio" id="songs_2" label="Video Killed the Radio Star 📼" name="songs" />
                <Choice type="radio" id="songs_3" label="Lightning Crashes 🌩" name="songs" />
                <Choice type="radio" id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs" />
            </form>
        ),
    },
    {
        name: 'Group with preselected option',
        component: () => (
            <form>
                <Choice type="radio" id="songs_1" label="Island in the Sun 🌴" name="songs-pre-selected" />
                <Choice
                    type="radio"
                    defaultChecked={true}
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs-pre-selected"
                />
                <Choice type="radio" id="songs_3" label="Lightning Crashes 🌩" name="songs-pre-selected" />
                <Choice type="radio" id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs-pre-selected" />
            </form>
        ),
    },
    {
        name: 'Group with disabled option',
        component: () => (
            <form>
                <Choice type="radio" id="songs_1" label="Island in the Sun 🌴" name="songs-pre-selected" />
                <Choice type="radio" id="songs_2" label="Video Killed the Radio Star 📼" name="songs-pre-selected" />
                <Choice type="radio" id="songs_3" label="Lightning Crashes 🌩" name="songs-pre-selected" />
                <Choice
                    type="radio"
                    disabled={true}
                    id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs-pre-selected"
                />
            </form>
        ),
    },
    {
        name: 'Radio panel',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, radioKey}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'one'}
                                        label="Musician, deceased"
                                        name="radio-panel"
                                        heading="David Bowie"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('one')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'two'}
                                        defaultChecked={true}
                                        name="radio-panel"
                                        label="I Bet That You Look Good on the Dancefloor"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('two')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'three'}
                                        label="Avocado enthusiast"
                                        name="radio-panel"
                                        heading="Christopher Wright"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('three')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'four'}
                                        label="That green rubbery dude"
                                        name="radio-panel"
                                        heading="Gumbo"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('four')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        id="five"
                                        checked={radioKey === 'five'}
                                        label="He doesn’t even go here!"
                                        name="radio-panel"
                                        heading="Mitchell Busby"
                                        onChange={toggleRadio('five')}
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
        name: 'Radio panel with disabled options',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, radioKey}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'one'}
                                        disabled={true}
                                        label="Musician, deceased"
                                        name="radio-panel-variant"
                                        heading="David Bowie"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('one')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'two'}
                                        defaultChecked={true}
                                        name="radio-panel-variant"
                                        label="I Bet That You Look Good on the Dancefloor"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('two')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'three'}
                                        disabled={true}
                                        label="Avocado enthusiast"
                                        name="radio-panel-variant"
                                        heading="Christopher Wright"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('three')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'four'}
                                        label="That green rubbery dude"
                                        name="radio-panel-variant"
                                        heading="Gumbo"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('four')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        id="five"
                                        checked={radioKey === 'five'}
                                        label="He doesn’t even go here!"
                                        name="radio-panel-variant"
                                        heading="Mitchell Busby"
                                        onChange={toggleRadio('five')}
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
        name: 'Radio panel compact',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, radioKey}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={radioKey === 'one'}
                                        heading="1 – 10"
                                        name="story"
                                        label="That is small"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('one')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={radioKey === 'two'}
                                        name="story"
                                        label="11 - 100"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('two')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={radioKey === 'three'}
                                        name="story"
                                        label="101 - 1,000"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('three')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="compact-panel"
                                        type="radio"
                                        checked={radioKey === 'four'}
                                        heading="1,000+ "
                                        name="story"
                                        label="Quite a lot"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('four')}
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
        name: 'Stateful',
        component: () => (
            <StoryOuter>
                <StatefulChoicePanelGroup />
            </StoryOuter>
        ),
    },
    {
        name: 'Checkbox panel compact',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({handleCheckboxChange, radioKey, checkbox}) => {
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
];

export {examples};

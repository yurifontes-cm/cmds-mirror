import React, { Component } from 'react';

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
    toggleRadio: (radioKey: string) => (event: React.FormEvent<HTMLInputElement>) => void;
}

type RenderCallback = (args: RenderProps) => JSX.Element;

type State = {
    radioKey: null | string;
};
interface Props {
    children: RenderCallback;
}

class StatePanel extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            radioKey: null
        };
    }

    toggleRadio = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                radioKey: key
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {radioKey} = this.state;

        return render({
            radioKey,
            toggleRadio: this.toggleRadio
        });
    }
}

interface StatefulProps {}

type StatefulState = {
    codename: null | string;
};

// eslint-disable-next-line react/no-multi-comp
class StatefulChoiceGroup extends Component<StatefulProps, StatefulState> {
    constructor(props) {
        super(props);
        this.state = {
            codename: null
        };
    }
    render() {
        const {codename} = this.state;

        return (
            <div>
                {['alpha', 'bravo', 'charlie'].map(el => {
                    return (
                        <Choice
                            checked={el === codename}
                            name="foo"
                            label={el}
                            id={el}
                            key={el}
                            onChange={(evt) => {
                                const {currentTarget} = evt;
                               return this.setState({ codename: currentTarget.id })
                            }}
                        />
                    );
                })}
            </div>
        );
    }
}

const examples = [
    {
        name: 'Default',
        component: () => <Choice type="radio" name="choice" id="choice" label="Video Killed the Radio Star 📼" />
    },
    {
        name: 'Group',
        component: () => (
            <form>
                <Choice type="radio" id="songs_1" label="Island in the Sun 🌴" name="songs" />
                <Choice type="radio" id="songs_2" label="Video Killed the Radio Star 📼" name="songs" />
                <Choice type="radio" id="songs_3" label="Lightning Crashes 🌩" name="songs" />
                <Choice type="radio" id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs" />
            </form>
        )
    },
    {
        name: 'Group with preselected option',
        component: () => (
            <form>
                <Choice type="radio" id="songs_1" label="Island in the Sun 🌴" name="songs-pre-selected" />
                <Choice type="radio" defaultChecked={true} id="songs_2" label="Video Killed the Radio Star 📼" name="songs-pre-selected" />
                <Choice type="radio" id="songs_3" label="Lightning Crashes 🌩" name="songs-pre-selected" />
                <Choice type="radio" id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs-pre-selected" />
            </form>
        )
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
                                        label="This is a label"
                                        name="story"
                                        heading="Heading here"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('one')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'two'}
                                        // defaultChecked={true}
                                        name="story"
                                        label="Label (posing as a heading because heading not specified)"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('two')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'three'}
                                        label="This is a label"
                                        name="story"
                                        heading="Heading here"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('three')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <Choice
                                        appearance="panel"
                                        type="radio"
                                        checked={radioKey === 'four'}
                                        label="This is a label"
                                        name="story"
                                        heading="Heading here"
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
                                        label="This is a label"
                                        name="story"
                                        heading="Heading here"
                                        onChange={toggleRadio('five')}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        )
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
                                        name="story"
                                        label="1 - 10"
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
                                        name="story"
                                        label="1,000+ "
                                        id={uuid.v4()}
                                        onChange={toggleRadio('four')}
                                    />
                                </div>
                            </div>
                        );
                    }}
                </StatePanel>
            </StoryOuter>
        )
    }
];

export {examples};

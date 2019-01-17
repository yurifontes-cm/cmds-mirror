import React, {Component} from 'react';
import {RadioPanel} from '../src';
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
class StatefulRadioPanelGroup extends Component<StatefulProps, StatefulState> {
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
                        <RadioPanel
                            checked={el === codename}
                            groupName="foo"
                            heading={el}
                            id={el}
                            key={el}
                            onChange={(evt) => {
                                const {currentTarget} = evt;
                               return this.setState({ codename: currentTarget.id})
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
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, radioKey}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        checked={radioKey === 'one'}
                                        description="This is a description"
                                        groupName="story"
                                        heading="Heading here"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('one')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        checked={radioKey === 'two'}
                                        defaultChecked={true}
                                        groupName="story"
                                        heading="Heading here"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('two')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        checked={radioKey === 'three'}
                                        description="This is a description"
                                        groupName="story"
                                        heading="Heading here"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('three')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        checked={radioKey === 'four'}
                                        description="This is a description"
                                        groupName="story"
                                        heading="Heading here"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('four')}
                                    />
                                </div>
                                <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        id="five"
                                        checked={radioKey === 'five'}
                                        description="This is a description"
                                        groupName="story"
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
        name: 'narrow',
        component: () => (
            <StoryOuter>
                <StatePanel>
                    {({toggleRadio, radioKey}) => {
                        return (
                            <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        appearance="compact"
                                        checked={radioKey === 'one'}
                                        groupName="story"
                                        heading="1 - 10"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('one')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        appearance="compact"
                                        checked={radioKey === 'two'}
                                        groupName="story"
                                        heading="11 - 100"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('two')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        appearance="compact"
                                        checked={radioKey === 'three'}
                                        groupName="story"
                                        heading="101 - 1,000"
                                        id={uuid.v4()}
                                        onChange={toggleRadio('three')}
                                    />
                                </div>
                                <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
                                    <RadioPanel
                                        appearance="compact"
                                        checked={radioKey === 'four'}
                                        groupName="story"
                                        heading="1,000+ "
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
    },
    {
        name: 'Stateful',
        component: () => (
            <StoryOuter>
                <StatefulRadioPanelGroup />
            </StoryOuter>
        )
    }
];

export {examples};

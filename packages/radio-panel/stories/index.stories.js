import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import { RadioPanel } from '../src/index.js';
import uuid from 'uuid';
import '@cm-utils/polyfills';
import './stories.scss';
import '../../../storybook/common.scss';

import styled from 'styled-components';

const StoryOuter = styled.div`
    margin: 50px auto;
    width: 50%;

    > div > div {
        margin: 5px;
    }
`;

class StatePanel extends Component {
    constructor() {
        super();
        this.state = {
            radioKey: null
        };
    }

    toggleRadio = key => () => {
        this.setState(() => {
            return {
                radioKey: key
            };
        });
    };

    render() {
        const { children: render } = this.props;
        const { radioKey } = this.state;

        return render({
            radioKey,
            toggleRadio: this.toggleRadio
        });
    }
}

// eslint-disable-next-line react/no-multi-comp
class StatefulRadioPanelGroup extends Component {
    constructor() {
        super();
        this.state = {
            codename: null
        };
    }
    render() {
        const { codename } = this.state;

        return (
            <div>
                {['alpha', 'bravo', 'charlie'].map(e => {
                    return (
                        <RadioPanel
                            checked={e === codename}
                            groupName="foo"
                            heading={e}
                            id={e}
                            key={e}
                            onChange={evt => this.setState({ codename: evt.target.id })}
                        />
                    );
                })}
            </div>
        );
    }
}

storiesOf('RadioPanel', module)
    .add('default', () => (
        <StoryOuter>
            <StatePanel>
                {({ toggleRadio, radioKey }) => {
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
    ))
    .add('narrow', () => (
        <StoryOuter>
            <StatePanel>
                {({ toggleRadio, radioKey }) => {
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
    ))
    .add('stateful', () => (
        <StoryOuter>
            <StatefulRadioPanelGroup />
        </StoryOuter>
    ));

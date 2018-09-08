import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import { RadioPanel } from '../src/index.js';
import uuid from 'uuid';
import 'cm-polyfill';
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

class StatefulRadioPanelGroup extends React.Component {
  constructor() {
    super();
    this.state = {
      codename: null,
    }
  }
  render() {
    const {codename} = this.state;

    return (
      <div>
        { 
          ['alpha', 'bravo', 'charlie'].map(e => {
            return (
              <RadioPanel
                checked={e === codename}
                heading={e}
                key={e}
                id={e}
                groupName="foo"
                onChange={(evt) => this.setState({codename: evt.target.id})}
              />
            )
          })
        }
      </div>
    )
  }
}

storiesOf('RadioPanel', module)
  .add('default', () => (
    <StoryOuter>
      <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
          <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
          <RadioPanel
            defaultChecked={true}
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
          <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
          <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid">
          <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
          />
        </div>
      </div>
    </StoryOuter>
))
  .add('narrow', () => (
    <StoryOuter>
      <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid">
        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
          <RadioPanel
            appearance="compact"
            groupName="story"
            heading="1 - 10"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
          <RadioPanel
            appearance="compact"
            defaultChecked={true}
            groupName="story"
            heading="11 - 100"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
          <RadioPanel
            appearance="compact"
            groupName="story"
            heading="101 - 1,000"
            id={uuid.v4()}
          />
        </div>
        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid">
          <RadioPanel
            appearance="compact"
            groupName="story"
            heading="1,000+ "
            id={uuid.v4()}
          />
        </div>
      </div>
    </StoryOuter>
))
  .add('stateful', () => (
      <StoryOuter>
        <StatefulRadioPanelGroup />
      </StoryOuter>
  ));

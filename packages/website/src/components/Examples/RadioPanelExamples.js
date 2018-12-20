import React, {Component} from 'react';
import uuid from 'uuid';
import {RadioPanel} from '@cmds/radio-panel';
import {CodeBlockExample} from '~components/CodeBlock';

class StatePanel extends Component {
    constructor() {
        super();
        this.state = {
            radioKey: null,
        };
    }

    toggleRadio = key => () => {
        this.setState(() => {
            return {
                radioKey: key,
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {radioKey} = this.state;

        return render({
            radioKey,
            toggleRadio: this.toggleRadio,
        });
    }
}

const RadioPanelExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked="true"
            groupName="default"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="default"
            heading="Heading here"
        />
    </div>
</div>`}
            id="radio-default"
            title="Default radio panel"
        >
            <StatePanel>
                {({radioKey, toggleRadio}) => (
                    <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
                        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'one'}
                                description="This is a description"
                                groupName="default"
                                heading="Heading here"
                                id={uuid.v4()}
                                onChange={toggleRadio('one')}
                            />
                        </div>
                        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked="true"
                                checked={radioKey === 'two'}
                                groupName="default"
                                heading="Heading here"
                                id={uuid.v4()}
                                onChange={toggleRadio('two')}
                            />
                        </div>
                        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'three'}
                                description="This is a description"
                                groupName="default"
                                heading="Heading here"
                                id={uuid.v4()}
                                onChange={toggleRadio('three')}
                            />
                        </div>
                        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'four'}
                                description="This is a description"
                                groupName="default"
                                heading="Heading here"
                                id={uuid.v4()}
                                onChange={toggleRadio('four')}
                            />
                        </div>
                        <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'five'}
                                description="This is a description"
                                groupName="default"
                                heading="Heading here"
                                onChange={toggleRadio('five')}
                            />
                        </div>
                    </div>
                )}
            </StatePanel>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<div className="cmds-radio-panel--compact cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            groupName="story"
            heading="1 - 10"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked="true"
            groupName="story"
            heading="11 - 100"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            groupName="story"
            heading="101 - 1,000"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            groupName="story"
            heading="1,000+"
            id={uuid.v4()}
        />
    </div>
</div>`}
            id="radio-compact"
            title="Compact radio panel"
        >
            <StatePanel>
                {({radioKey, toggleRadio}) => (
                    <div className="cmds-radio-panel--compact cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
                        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'one'}
                                groupName="story"
                                heading="1 - 10"
                                id={uuid.v4()}
                                onChange={toggleRadio('one')}
                            />
                        </div>
                        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'two'}
                                groupName="story"
                                heading="11 - 100"
                                id={uuid.v4()}
                                onChange={toggleRadio('two')}
                            />
                        </div>
                        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'three'}
                                groupName="story"
                                heading="101 - 1,000"
                                id={uuid.v4()}
                                onChange={toggleRadio('three')}
                            />
                        </div>
                        <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                            <RadioPanel
                                checked={radioKey === 'four'}
                                groupName="story"
                                heading="1,000+"
                                id={uuid.v4()}
                                onChange={toggleRadio('four')}
                            />
                        </div>
                    </div>
                )}
            </StatePanel>
        </CodeBlockExample>
    </React.Fragment>
);

export {RadioPanelExamples};

import React, {Component} from 'react';
import uuid from 'uuid';
import {RadioPanel} from '@cmds/radio-panel';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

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
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <StatePanel>
                            {({radioKey, toggleRadio}) => (
                                <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
                                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'one'}
                                            description="This is a description"
                                            groupName="default"
                                            heading="Heading here"
                                            id="option-1"
                                            onChange={toggleRadio('one')}
                                        />
                                    </div>
                                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked="true"
                                            checked={radioKey === 'two'}
                                            groupName="default"
                                            heading="Heading here"
                                            id="option-2"
                                            onChange={toggleRadio('two')}
                                        />
                                    </div>
                                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'three'}
                                            description="This is a description"
                                            groupName="default"
                                            heading="Heading here"
                                            id="option-3"
                                            onChange={toggleRadio('three')}
                                        />
                                    </div>
                                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'four'}
                                            description="This is a description"
                                            groupName="default"
                                            heading="Heading here"
                                            id="option-4"
                                            onChange={toggleRadio('four')}
                                        />
                                    </div>
                                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'five'}
                                            description="This is a description"
                                            groupName="default"
                                            heading="Heading here"
                                            id="option-5"
                                            onChange={toggleRadio('five')}
                                        />
                                    </div>
                                </div>
                            )}
                        </StatePanel>
                    </div>
                </div>
                <CodeBlock>
{`<div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'one'}
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id="option-1"
            onChange={toggleRadio('one')}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked="true"
            checked={radioKey === 'two'}
            groupName="default"
            heading="Heading here"
            id="option-2"
            onChange={toggleRadio('two')}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'three'}
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id="option-3"
            onChange={toggleRadio('three')}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'four'}
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id="option-4"
            onChange={toggleRadio('four')}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'five'}
            description="This is a description"
            groupName="default"
            heading="Heading here"
            id="option-5"
            onChange={toggleRadio('five')}
        />
    </div>
</div>`}
                </CodeBlock>
                <h3 className="doc-h3">Compact Radio panel</h3>
                <div className="cmds-grid cmds-grid--fluid cmds-grid--wrap cmds-grid--gutter-h cmds-grid--gutter-v-x-large">
                    <div className="cmds-grid-12 cmds-grid__item">
                        <StatePanel>
                            {({radioKey, toggleRadio}) => (
                                <div className="cmds-radio-panel--compact cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
                                    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'one'}
                                            groupName="story"
                                            heading="1 - 10"
                                            id="compact-option-1"
                                            onChange={toggleRadio('one')}
                                        />
                                    </div>
                                    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'two'}
                                            groupName="story"
                                            heading="11 - 100"
                                            id="compact-option-2"
                                            onChange={toggleRadio('two')}
                                        />
                                    </div>
                                    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'three'}
                                            groupName="story"
                                            heading="101 - 1,000"
                                            id="compact-option-3"
                                            onChange={toggleRadio('three')}
                                        />
                                    </div>
                                    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
                                        <RadioPanel
                                            checked={radioKey === 'four'}
                                            groupName="story"
                                            heading="1,000+"
                                            id="compact-option-4"
                                            onChange={toggleRadio('four')}
                                        />
                                    </div>
                                </div>
                            )}
                        </StatePanel>
                    </div>
                </div>
                <CodeBlock>
{`<div className="cmds-radio-panel--compact cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'one'}
            groupName="story"
            heading="1 - 10"
            id="compact-option-1"
            onChange={toggleRadio('one')}
        />
    </div>
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'two'}
            groupName="story"
            heading="11 - 100"
            id="compact-option-2"
            onChange={toggleRadio('two')}
        />
    </div>
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'three'}
            groupName="story"
            heading="101 - 1,000"
            id="compact-option-3"
            onChange={toggleRadio('three')}
        />
    </div>
    <div className="cmds-grid-12 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            checked={radioKey === 'four'}
            groupName="story"
            heading="1,000+"
            id="compact-option-4"
            onChange={toggleRadio('four')}
        />
    </div>
</div>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {RadioPanelExamples};

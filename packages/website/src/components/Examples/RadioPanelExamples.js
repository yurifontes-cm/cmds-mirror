import React, {Component} from 'react';
import uuid from 'uuid';
import {RadioPanel} from '@cmds/radio-panel';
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
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default radio panel</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="compact"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Compact radio panel</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="compact">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<div className="cmds-radio-panel--compact cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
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
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
            </div>
        </div>
    </React.Fragment>
);

export {RadioPanelExamples};

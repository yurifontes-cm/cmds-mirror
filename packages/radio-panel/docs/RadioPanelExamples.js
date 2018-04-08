import React from 'react';
import uuid from 'uuid';
import {RadioPanel} from '../../radio-panel/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

import '../src/RadioPanel.scss';

const RadioPanelExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default radio panel</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="default">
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
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            defaultChecked="true"
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
            id={uuid.v4()}
        />
    </div>
    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
        <RadioPanel
            description="This is a description"
            groupName="story"
            heading="Heading here"
        />
    </div>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-v-small">
                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                        <RadioPanel
                            description="This is a description"
                            groupName="story"
                            heading="Heading here"
                            id={uuid.v4()}
                        />
                    </div>
                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                        <RadioPanel
                            defaultChecked="true"
                            groupName="story"
                            heading="Heading here"
                            id={uuid.v4()}
                        />
                    </div>
                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                        <RadioPanel
                            description="This is a description"
                            groupName="story"
                            heading="Heading here"
                            id={uuid.v4()}
                        />
                    </div>
                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                        <RadioPanel
                            description="This is a description"
                            groupName="story"
                            heading="Heading here"
                            id={uuid.v4()}
                        />
                    </div>
                    <div className="cmds-grid-6 cmds-grid cmds-grid--fluid cmds-grid__item">
                        <RadioPanel
                            description="This is a description"
                            groupName="story"
                            heading="Heading here"
                        />
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export {RadioPanelExamples};

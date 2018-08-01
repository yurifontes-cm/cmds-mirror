import React, {PureComponent} from 'react';
import {Progress} from '@cmds/progress';
import {CodeBlock} from '~components/CodeBlock';

import styled from 'styled-components';

const ProgressInner = styled.div`
    margin: 50px auto;
    width: 50%;
`;

const ProgressButton = styled.div`
    display: flex;
    justify-content: center;
    padding: 30px 0;

    button {
        background-color: #eee;
        border: 1px solid #ddd;
        border-radius: 5px;
        margin: 0 20px;
        padding: 10px 20px;

        &:active {
            transform: translate(1px, 1px);
        }
    }
`;

class ProgressExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            percent: 50.1,
            curStep: 3,
            totalStep: 6,
        };
    }

    updateStep = progress => {
        const {curStep, totalStep} = this.state;

        if (progress) {
            if (curStep < totalStep) {
                this.setState(state => ({curStep: state.curStep + 1}));
            }
        } else if (curStep > 0) {
            this.setState(state => ({curStep: state.curStep - 1}));
        }
    };

    updateProgress = progress => {
        const {percent} = this.state;

        if (progress) {
            if (percent < 100) {
                this.setState(state => ({percent: state.percent + 16.7}));
            }
        } else if (percent > 0.5) {
            this.setState(state => ({percent: state.percent - 16.7}));
        }

        this.updateStep(progress);
    };

    render() {
        const {curStep, totalStep, percent} = this.state;
        const text = `You have completed ${curStep} of ${totalStep} actions`;

        return (
            <div>
                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="default"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Default</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="default">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<ProgressInner>
    <Progress percent={percent}
        text={text}
    />
    <ProgressButton>
        <button onClick={() => this.updateProgress(false)}>-5</button>
        <button onClick={() => this.updateProgress(true)}>+5</button>
    </ProgressButton>
</ProgressInner>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <ProgressInner>
                            <Progress percent={percent}
                                text={text}
                            />
                            <ProgressButton>
                                <button onClick={() => this.updateProgress(false)}>-5</button>
                                <button onClick={() => this.updateProgress(true)}>+5</button>
                            </ProgressButton>
                        </ProgressInner>
                    </div>
                </div>
                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="line-top"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Top Line</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="line-top">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<ProgressInner>
    <Progress 
        appearance="line-top"
        percent={percent}
        text={text}
    />
    <ProgressButton>
        <button onClick={() => this.updateProgress(false)}>-5</button>
        <button onClick={() => this.updateProgress(true)}>+5</button>
    </ProgressButton>
</ProgressInner>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <ProgressInner>
                            <Progress appearance="line-top"
                                percent={percent}
                                stepMax={totalStep}
                                stepNow={curStep}
                            />
                            <ProgressButton>
                                <button onClick={() => this.updateProgress(false)}>-5</button>
                                <button onClick={() => this.updateProgress(true)}>+5</button>
                            </ProgressButton>
                        </ProgressInner>
                    </div>
                </div>
            </div>
        );
    }
}

export {ProgressExamples};

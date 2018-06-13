import React, {PureComponent} from 'react';
import {Button} from '@cmds/button';
import {Spinner} from '@cmds/spinner';
import {CodeBlock} from '~components/CodeBlock';

class SpinnerExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: true,
        };
    }

    toggleSpinner = () => {
        this.setState(state => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <div>
                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="default"
                            type="checkbox"
                        />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Default</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="default"
                                >
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>{'<Spinner align="center" />'}</CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">{this.state.isActive && <Spinner align="center" />}</div>
                    <Button onClick={() => this.toggleSpinner()}>Toggle</Button>
                </div>

                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="large"
                            type="checkbox"
                        />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Large</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="large"
                                >
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>{'<Spinner align="center" size="large" />'}</CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <Spinner align="center"
                            size="large"
                        />
                    </div>
                </div>
            </div>
        );
    }
}

export {SpinnerExamples};

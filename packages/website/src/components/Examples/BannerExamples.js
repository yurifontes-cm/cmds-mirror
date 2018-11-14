import React, {PureComponent} from 'react';
import {Banner} from '@cmds/banner';
import {CautionIcon, CloseCircleIcon, InfoIcon, TickIcon} from '@cmds/icon';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
class BannerExamples extends PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: true,
        };
    }

    toggleActive = () => {
        this.setState(state => ({isActive: !state.isActive}));
    };

    render() {
        return (
            <React.Fragment>
                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="default"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Default (unstyled) banner</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="default">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<Banner>
            Good morning.
        </Banner>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <Banner>
                            Good morning.
                        </Banner>
                    </div>
                </div>

                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="info"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Information banner</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="info">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<Banner appearance="info"
    heading="Your card has been saved"
>
    <p>Make sure you purchase a ticket for the lottery.</p>
</Banner>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <Banner appearance="info"
                            heading="Your card has been saved"
                        >
                            <p>Make sure you purchase a ticket for the lottery.</p>
                        </Banner>
                    </div>
                </div>

                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="success"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Success banner</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="success">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<Banner appearance="success"
    heading="Your card has been saved"
/>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <Banner appearance="success"
                            heading="Your card has been saved"
                        />
                    </div>
                </div>

                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="error"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Error banner</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="error">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<Banner appearance="error">
    <p>Oh no, something has gone wrong.</p>
</Banner>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        <Banner appearance="error">
                            <p>Oh no, something has gone wrong.</p>
                        </Banner>
                    </div>
                </div>

                <div>
                    <div className="doc-o-container">
                        <input className="c-codeblock-action"
                            id="caution"
                            type="checkbox" />
                        <div className="cmds-grid cmds-grid--v-center">
                            <h3 className="doc-h3">Caution banner</h3>
                            <div className="cmds-grid--split">
                                <label className="c-codeblock-trigger"
                                    htmlFor="caution">
                                    ＜<span>⁄</span>＞
                                </label>
                            </div>
                        </div>
                        <div className="c-codeblock-target">
                            <CodeBlock>
                                {`<Banner appearance="caution"
    heading="Error"
    toggleActive={this.toggleActive}
>
    <p>Oh no, something has gone wrong.</p>
</Banner>`}
                            </CodeBlock>
                        </div>
                    </div>
                    <div className="cmds-grid--doc">
                        {this.state.isActive && (
                            <Banner appearance="caution"
                                heading="Error"
                                toggleActive={this.toggleActive}
                            >
                                <p>Oh no, something has gone wrong.</p>
                            </Banner>
                        )}
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

export {BannerExamples};

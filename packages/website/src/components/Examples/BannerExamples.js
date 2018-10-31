import React from 'react';
import {Banner} from '@cmds/banner';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const BannerExamples = () => (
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
                        {`<Banner appearance="info">
    Make sure you purchase a ticket for the lottery.
</Banner>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Banner appearance="info">
                    Make sure you purchase a ticket for the lottery.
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
                        {`<Banner appearance="success">
    Congratulations. You have won.
</Banner>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Banner appearance="success">
                    Congratulations. You have won.
                </Banner>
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
    Oh no, something has gone wrong.
</Banner>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Banner appearance="error">
                    Oh no, something has gone wrong.
                </Banner>
            </div>
        </div>

        {/* <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="error"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Accent banner</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="error">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Banner
    appearance="normal"
    accentColor="green"
>
    <div className="cmds-grid cmds-grid--fluid">
        <div style={{color: '#70a438'}}>
            <TickIcon isActive={true} size="28" />
        </div>
        <div className="c-banner__content">
            <h2 className="c-banner__heading">Your card has been saved</h2>
            <p>We have made a small authorization on your new card, but no funds were taken</p>
        </div>
    </div>
</Banner>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Banner
                    appearance="normal"
                    accentColor="green"
                >
                    <div className="cmds-grid cmds-grid--fluid">
                        <div style={{color: '#70a438'}}>
                            <TickIcon isActive={true} size="28" />
                        </div>
                        <div className="c-banner__content">
                            <h2 className="c-banner__heading">Your card has been saved</h2>
                            <p>We have made a small authorization on your new card, but no funds were taken</p>
                        </div>
                    </div>
                </Banner>
            </div>
        </div> */}
    </React.Fragment>
);

export {BannerExamples};

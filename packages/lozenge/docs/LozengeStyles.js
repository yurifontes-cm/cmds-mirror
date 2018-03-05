import React from 'react';
import {Lozenge} from '../../lozenge/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';
import '../../css-global/src/index.scss';
import '../src/Lozenge.scss';

const LozengeStyles = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Lozenge>Developer</Lozenge>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Lozenge>Developer</Lozenge>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="text" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Alongside text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="text">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
    <div className="cmds-grid__item">
        This is the history of CMDS
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Editor</Lozenge>
    </div>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        This is the history of CMDS
                    </div>
                    <div className="cmds-grid__item">
                        <Lozenge>Editor</Lozenge>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="larger-text" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Alongside heading (larger text)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="larger-text">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
    <div className="cmds-grid__item">
        <h1 className="cmds-heading-headline--large">This is the history of CMDS</h1>
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Editor</Lozenge>
    </div>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        <h1 className="cmds-heading-headline--large">This is the history of CMDS</h1>
                    </div>
                    <div className="cmds-grid__item">
                        <Lozenge>Editor</Lozenge>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="row" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Lozenges in a row</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="row">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--v-center">
    <div className="cmds-grid__item">
        <Lozenge>Developer setting</Lozenge>
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Campaign Monitor</Lozenge>
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Email is not dead</Lozenge>
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Eat your greens</Lozenge>
    </div>
    <div className="cmds-grid__item">
        <Lozenge>Australia Day</Lozenge>
    </div>
</div>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-large cmds-grid--v-center">
                    <div className="cmds-grid__item">
                        <Lozenge>Developer setting</Lozenge>
                    </div>
                    <div className="cmds-grid__item">
                        <Lozenge>Campaign Monitor</Lozenge>
                    </div>
                    <div className="cmds-grid__item">
                        <Lozenge>Email is not dead</Lozenge>
                    </div>
                    <div className="cmds-grid__item">
                        <Lozenge>Eat your greens</Lozenge>
                    </div>
                    <div className="cmds-grid__item">
                        <Lozenge>Australia Day</Lozenge>
                    </div>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export {LozengeStyles};

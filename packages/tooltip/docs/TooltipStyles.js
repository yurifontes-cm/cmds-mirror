import React from 'react';
import {Tooltip} from '../../tooltip/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';
import '../src/Tooltip.scss';

const tooltipExample = {
    backgroundColor: '#fafafb',
    border: '1px solid #8e9aad',
    borderRadius: '3px',
    margin: '3rem',
    padding: '4rem',
    textAlign: 'center',
    width: '25rem',
};

const TooltipStyles = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <h2 className="doc-h2">Styles</h2>
                <p>Hover over the bold text in each area to show the tooltip.</p>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="style-default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="style-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="default-tip"
    isInline={false}
>
    <strong>Island in the Sun</strong>
    <div>
        🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝
    </div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip
                    id="default-tip"
                    isInline={false}
                >
                    <strong>Island in the Sun</strong>
                    <div>
                        🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝
                    </div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="style-always-active" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Always active</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="style-always-active">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<p>The lead singer of <Tooltip
        cssControlled={false}
        id="active-tip"
        isActive={true}
    >
    <strong>Weezer</strong>
    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
</Tooltip> is Rivers Cuomo.</p>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <p>The lead singer of <Tooltip
                        cssControlled={false}
                        id="active-tip"
                        isActive={true}
                    >
                    <strong>Weezer</strong>
                    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
                </Tooltip> is Rivers Cuomo.</p>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="style-multi-p" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">More than one paragraph</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="style-multi-p">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip id="paragraphs-tip">
    <strong>Island in the Sun</strong>
    <div>
        <p>On an island in the sun<br />
        We’ll be playing and having fun<br />
        And it makes me feel so fine<br />
        I can’t control my brain</p>
        <p>When you’re on a golden sea<br />
        You don’t need no memory<br />
        Just a place to call your own<br />
        As we drift into the zone</p>
    </div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="paragraphs-tip">
                    <strong>Island in the Sun</strong>
                    <div>
                        <p>On an island in the sun<br />
                        We’ll be playing and having fun<br />
                        And it makes me feel so fine<br />
                        I can’t control my brain</p>
                        <p>When you’re on a golden sea<br />
                        You don’t need no memory<br />
                        Just a place to call your own<br />
                        As we drift into the zone</p>
                    </div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="style-inline" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Inline text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="style-inline">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<p>The lead singer of <Tooltip id="inline-tip">
    <strong>Weezer</strong>
    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
</Tooltip> is Rivers Cuomo.</p>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <p>The lead singer of <Tooltip id="inline-tip">
                    <strong>Weezer</strong>
                    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
                </Tooltip> is Rivers Cuomo.</p>
            </div>
        </div>
    </React.Fragment>
);

export {TooltipStyles};

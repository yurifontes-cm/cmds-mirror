import React from 'react';
import {Tooltip} from '@cmds/tooltip';
import {CodeBlock} from '~components/CodeBlock';

const tooltipExample = {
    backgroundColor: '#fafafb',
    border: '1px solid #8e9aad',
    borderRadius: '3px',
    margin: '3rem',
    padding: '4rem',
    textAlign: 'center',
    width: '25rem',
};
/* eslint-disable max-len */
const TooltipDescription = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container c-section--description">
                <p>Hover over the bold text in each area to show the tooltip. All <code>position</code> options can be found in the props table.</p>
                <h3 className="doc-h3">Standard</h3>
            </div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="standard"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="standard">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<p>The lead singer of <Tooltip id="weezer-tip">
    <span>Weezer</span>
    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
 </Tooltip> is Rivers Cuomo.</p>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <p>The lead singer of <Tooltip id="weezer-tip">
                    <strong>Weezer</strong>
                    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
                 </Tooltip> is Rivers Cuomo.</p>
            </div>
        </div>
    </React.Fragment>
);

const TooltipPosition = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-tl"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Position set to <code>top-left</code></h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-tl">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="top-left-tip"
    position="top-left"
>
    <strong>top-left</strong>
    <div>Good morning hello! 😸</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip
                    id="top-left-tip"
                    position="top-left"
                >
                    <strong>top-left</strong>
                    <div>Good morning hello! 😸</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-br"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Position set to <code>bottom-right</code></h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-br">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="bottom-right-tip"
    isInline={false}
    position="bottom-right"
>
    <strong>bottom-right</strong>
    <div>Woah, can you see me? 😅</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="bottom-right-tip"
                    isInline={false}
                    position="bottom-right">
                    <strong>bottom-right</strong>
                    <div>Woah, can you see me? 😅</div>
                </Tooltip>
            </div>
        </div>
    </React.Fragment>
);

const TooltipStyles = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="style-always-active"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Always active</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="style-always-active">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="default-tip"
    cssControlled={false}
    isActive={true}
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
                <Tooltip id="default-tip"
                    cssControlled={false}
                    isActive={true}>
                    <strong>Island in the Sun</strong>
                    <div>🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="style-multi-p"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">More than one paragraph</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="style-multi-p">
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
                        <p>
                            On an island in the sun<br />
                            We’ll be playing and having fun<br />
                            And it makes me feel so fine<br />
                            I can’t control my brain
                        </p>
                        <p>
                            When you’re on a golden sea<br />
                            You don’t need no memory<br />
                            Just a place to call your own<br />
                            As we drift into the zone
                        </p>
                    </div>
                </Tooltip>
            </div>
        </div>
    </React.Fragment>
);

const TooltipWidth = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-50"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Width set to <code>50px</code></h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-50">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="width-50-tip"
    isInline={false}
    width="50"
>
    <p><strong>naughty</strong></p>
    <div>
        Hi! 🍬🍭🍫
    </div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="width-50-tip"
                    isInline={false}
                    width="50">
                    <p>
                        <strong>naughty</strong>
                    </p>
                    <div>Hi! 🍬🍭🍫</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-450"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Width set to <code>450px</code></h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-450">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="width-450-tip"
    isInline={false}
    width="450"
>
    <p><strong>Neil Gaiman</strong></p>
    <div>
        <p>Coraline discovered the door a little while after they moved into the house.</p>
        <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
        <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
        <p>There were other people who lived in the old house.</p>
    </div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="width-450-tip"
                    isInline={false}
                    width="450">
                    <p>
                        <strong>Neil Gaiman</strong>
                    </p>
                    <div>
                        <p>Coraline discovered the door a little while after they moved into the house.</p>
                        <p>
                            It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden
                            with huge old trees in it.
                        </p>
                        <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                        <p>There were other people who lived in the old house.</p>
                    </div>
                </Tooltip>
            </div>
        </div>
    </React.Fragment>
);

const TooltipOffset = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container c-section--description">
                <h3 className="doc-h3">Offset</h3>
                <p>Use <code>offset</code> to offset the tooltip with a negative or positive integer if the trigger area is small and the position is not centered or in the middle.</p>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="tiny-trigger"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="tiny-trigger">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="star-tip"
    isActive={true}
    offset={-9}
    position="bottom-left"
>
    <strong>ℹ️</strong>
    <div>that is some tiny tooltip trigger text</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip
                    id="star-tip"
                    isActive={true}
                    offset={-9}
                    position="bottom-left"
                >
                    <strong>ℹ️</strong>
                    <div>that is some tiny tooltip trigger text</div>
                </Tooltip>
            </div>
        </div>
    </React.Fragment>
);

export const ToolTipExamples = () => (
    <div>
        <TooltipDescription />
        <TooltipPosition />
        <TooltipStyles />
        <TooltipWidth />
        <TooltipOffset />
    </div>
);

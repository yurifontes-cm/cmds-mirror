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

const TooltipPosition = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <h2 className="doc-h2">Position</h2>
                <p>Hover over the bold text in each area to show the tooltip.</p>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-bc"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">bottom-center - Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-bc"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip id="bottom-center-tip">
    <strong>bottom-center</strong>
    <div>Good morning hello! 😸</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="bottom-center-tip">
                    <strong>bottom-center</strong>
                    <div>Good morning hello! 😸</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-bl"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">bottom-left</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-bl"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="bottom-left-tip"
    isInline={false}
    position="bottom-left"
>
    <strong>bottom-left</strong>
    <div>Woah, can you see me? 😅</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="bottom-left-tip"
                    isInline={false}
                    position="bottom-left"
                >
                    <strong>bottom-left</strong>
                    <div>Woah, can you see me? 😅</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-br"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">bottom-right</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-br"
                        >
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
    <div>IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="bottom-right-tip"
                    isInline={false}
                    position="bottom-right"
                >
                    <strong>bottom-right</strong>
                    <div>IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-lm"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">left-middle</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-lm"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="left-middle-tip"
    isInline={false}
    position="left-middle"
>
    <strong>left-middle</strong>
    <div>Do you remember the other half of 23? 💭</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="left-middle-tip"
                    isInline={false}
                    position="left-middle"
                >
                    <strong>left-middle</strong>
                    <div>Do you remember the other half of 23? 💭</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-rm"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">right-middle</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-rm"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="right-middle-tip"
    isInline={false}
    position="right-middle"
>
    <strong>right-middle</strong>
    <div>Happy new year 2018! 🎉 🎉 🎉</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="right-middle-tip"
                    isInline={false}
                    position="right-middle"
                >
                    <strong>right-middle</strong>
                    <div>Happy new year 2018! 🎉 🎉 🎉</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-tc"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">top-center</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-tc"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="top-center-tip"
    isInline={false}
    position="top-center"
>
    <strong>top-center</strong>
    <div>You are the dancing queen / king 👑</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="top-center-tip"
                    isInline={false}
                    position="top-center"
                >
                    <strong>top-center</strong>
                    <div>You are the dancing queen / king 👑</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-tl"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">top-left</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-tl"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="top-left-tip"
    isInline={false}
    position="top-left"
>
    <strong>top-left</strong>
    <div>wake me up before you go-go 🌞</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="top-left-tip"
                    isInline={false}
                    position="top-left"
                >
                    <strong>top-left</strong>
                    <div>wake me up before you go-go 🌞</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="pos-tr"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">top-right</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="pos-tr"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="top-right-tip"
    isInline={false}
    position="top-right"
>
    <strong>top-right</strong>
    <div>here comes the sun dudududu ⛅️</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="top-right-tip"
                    isInline={false}
                    position="top-right"
                >
                    <strong>top-right</strong>
                    <div>here comes the sun dudududu ⛅️</div>
                </Tooltip>
            </div>
        </div>
    </React.Fragment>
);

const TooltipStyles = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <h2 className="doc-h2">Styles</h2>
                <p>Hover over the bold text in each area to show the tooltip.</p>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="style-default"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="style-default"
                        >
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
                <Tooltip id="default-tip"
                    isInline={false}
                >
                    <strong>Island in the Sun</strong>
                    <div>🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="style-always-active"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Always active</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="style-always-active"
                        >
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
                <p>
                    The lead singer of{' '}
                    <Tooltip cssControlled={false}
                        id="active-tip"
                        isActive={true}
                    >
                        <strong>Weezer</strong>
                        <span>An American rock band formed in Los Angeles in 1992 🎸</span>
                    </Tooltip>{' '}
                    is Rivers Cuomo.
                </p>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="style-multi-p"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">More than one paragraph</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="style-multi-p"
                        >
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

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="style-inline"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Inline text</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="style-inline"
                        >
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
                <p>
                    The lead singer of{' '}
                    <Tooltip id="inline-tip">
                        <strong>Weezer</strong>
                        <span>An American rock band formed in Los Angeles in 1992 🎸</span>
                    </Tooltip>{' '}
                    is Rivers Cuomo.
                </p>
            </div>
        </div>
    </React.Fragment>
);

const TooltipWidth = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <h2 className="doc-h2">Width</h2>
                <p>Hover over the bold text in each area to show the tooltip.</p>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-268"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default (268px)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-268"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Tooltip
    id="width-default-tip"
    isInline={false}
>
    <strong>Weezer</strong>
    <div>An American rock band formed in Los Angeles in 1992 🎸</div>
</Tooltip>`}
                    </CodeBlock>
                </div>
            </div>
            <div style={tooltipExample}>
                <Tooltip id="width-default-tip"
                    isInline={false}
                >
                    <strong>Weezer</strong>
                    <div>An American rock band formed in Los Angeles in 1992 🎸</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-50"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">50px</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-50"
                        >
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
                    width="50"
                >
                    <p>
                        <strong>naughty</strong>
                    </p>
                    <div>Hi! 🍬🍭🍫</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="width-450"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">450px</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="width-450"
                        >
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
                    width="450"
                >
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


export const ToolTipExamples = () => (
    <div>
        <TooltipPosition />
        <TooltipStyles />
        <TooltipWidth />
    </div>
);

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

const TooltipPosition = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <h2 className="doc-h2">Position</h2>
                <p>Hover over the bold text in each area to show the tooltip.</p>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-bc" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">bottom-center - Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-bc">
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
                <input type="checkbox" className="c-codeblock-action" id="pos-bl" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">bottom-left</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-bl">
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
                <Tooltip
                    id="bottom-left-tip"
                    isInline={false}
                    position="bottom-left"
                >
                    <strong>bottom-left</strong>
                    <div>Woah, can you see me? 😅</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-br" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">bottom-right</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-br">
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
                <Tooltip
                    id="bottom-right-tip"
                    isInline={false}
                    position="bottom-right"
                >
                    <strong>bottom-right</strong>
                    <div>IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-lm" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">left-middle</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-lm">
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
                <Tooltip
                    id="left-middle-tip"
                    isInline={false}
                    position="left-middle"
                >
                    <strong>left-middle</strong>
                    <div>Do you remember the other half of 23? 💭</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-rm" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">right-middle</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-rm">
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
                <Tooltip
                    id="right-middle-tip"
                    isInline={false}
                    position="right-middle"
                >
                    <strong>right-middle</strong>
                    <div>Happy new year 2018! 🎉 🎉 🎉</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-tc" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">top-center</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-tc">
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
                <Tooltip
                    id="top-center-tip"
                    isInline={false}
                    position="top-center"
                >
                    <strong>top-center</strong>
                    <div>You are the dancing queen / king 👑</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-tl" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">top-left</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-tl">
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
                <Tooltip
                    id="top-left-tip"
                    isInline={false}
                    position="top-left"
                >
                    <strong>top-left</strong>
                    <div>wake me up before you go-go 🌞</div>
                </Tooltip>
            </div>

            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="pos-tr" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">top-right</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="pos-tr">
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
                <Tooltip
                    id="top-right-tip"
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

export {TooltipPosition};

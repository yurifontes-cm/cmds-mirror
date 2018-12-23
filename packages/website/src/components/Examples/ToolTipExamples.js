import React from 'react';
import {Tooltip} from '@cmds/tooltip';
import {CodeBlockExample} from '~components/CodeBlock';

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
        <div className="doc-o-container c-section--description">
            <p>Hover over the bold text in each area to show the tooltip. All <code>position</code> options can be found in the props table.</p>
        </div>
        <CodeBlockExample
            codeString={`<p>The lead singer of <Tooltip id="weezer-tip">
    <span>Weezer</span>
    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
</Tooltip> is Rivers Cuomo.</p>`}
            id="tooltip-default"
            title="Default"
        >
            <div style={tooltipExample}>
                <p>The lead singer of <Tooltip id="weezer-tip">
                    <strong>Weezer</strong>
                    <span>An American rock band formed in Los Angeles in 1992 🎸</span>
                 </Tooltip> is Rivers Cuomo.</p>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

const TooltipPosition = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Tooltip
    id="top-left-tip"
    position="top-left"
>
    <strong>top-left</strong>
    <div>Good morning hello! 😸</div>
</Tooltip>`}
            id="tooltip-tl-pos"
            title="Top-left positioning"
        >
            <div style={tooltipExample}>
                <Tooltip
                    id="top-left-tip"
                    position="top-left"
                >
                    <strong>top-left</strong>
                    <div>Good morning hello! 😸</div>
                </Tooltip>
            </div>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Tooltip
    id="bottom-right-tip"
    isInline={false}
    position="bottom-right"
>
    <strong>bottom-right</strong>
    <div>Woah, can you see me? 😅</div>
</Tooltip>`}
            id="tooltip-br-pos"
            title="Bottom-right positioning"
        >
            <div style={tooltipExample}>
                <Tooltip id="bottom-right-tip"
                    isInline={false}
                    position="bottom-right">
                    <strong>bottom-right</strong>
                    <div>Woah, can you see me? 😅</div>
                </Tooltip>
            </div>
        </CodeBlockExample>
    </React.Fragment>
);

const TooltipStyles = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Tooltip
    id="default-tip"
    cssControlled={false}
    isActive={true}
>
    <strong>Island in the Sun</strong>
    <div>
        🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝
    </div>
</Tooltip>`}
            id="tooltip-active"
            title="Always active"
        >
            <div style={tooltipExample}>
                <Tooltip id="default-tip"
                    cssControlled={false}
                    isActive={true}>
                    <strong>Island in the Sun</strong>
                    <div>🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝</div>
                </Tooltip>
            </div>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Tooltip id="paragraphs-tip">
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
            id="tooltip-multiple-paragraphs"
            title="Multiple paragraphs"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

const TooltipWidth = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Tooltip
    id="width-50-tip"
    isInline={false}
    width="50"
>
    <p><strong>naughty</strong></p>
    <div>
        Hi! 🍬🍭🍫
    </div>
</Tooltip>`}
            id="tooltip-width-50"
            title="Width 50px"
        >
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
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Tooltip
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
            id="tooltip-width-450"
            title="Width 450px"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

const TooltipOffset = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Tooltip
    id="info-tip"
    isActive={true}
    offset={-9}
    position="bottom-left"
>
    <strong>ℹ️</strong>
    <div>that is some tiny tooltip trigger text</div>
</Tooltip>`}
            id="tooltip-offset"
            title="Offset"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

export const ToolTipExamples = () => (
    <React.Fragment>
        <TooltipDescription />
        <TooltipPosition />
        <TooltipStyles />
        <TooltipWidth />
        <TooltipOffset />
    </React.Fragment>
);

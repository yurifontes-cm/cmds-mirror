import React from 'react';
import {Tooltip} from '../../tooltip/src';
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
        <p>Hover over the bold text in each area to show the tooltip.</p>

        <h2 className="cmds-heading-title">Default</h2>
        <div style={tooltipExample}>
            <Tooltip id="default-tip">
                <strong>Island in the Sun</strong>
                <div>
                    🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝
                </div>
            </Tooltip>
        </div>

        <h2 className="cmds-heading-title">Always active</h2>
        <div style={tooltipExample}>
            <p>The lead singer of <Tooltip
                    cssControlled={false}
                    id="active-tip"
                    isActive={true}
                >
                <strong>Weezer</strong>
                <div>An American rock band formed in Los Angeles in 1992 🎸</div>
            </Tooltip> is Rivers Cuomo.</p>
        </div>

        <h2 className="cmds-heading-title">More than one paragraph</h2>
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

        <h2 className="cmds-heading-title">Inline text</h2>
        <div style={tooltipExample}>
            <p>The lead singer of <Tooltip id="inline-tip">
                <strong>Weezer</strong>
                <div>An American rock band formed in Los Angeles in 1992 🎸</div>
            </Tooltip> is Rivers Cuomo.</p>
        </div>

        <h2 className="cmds-heading-title">Tooltip position</h2>
        <h3 className="cmds-heading-sub-title">default (bottom-center)</h3>
        <div style={tooltipExample}>
            <Tooltip id="bottom-center-tip">
                <strong>bottom-center</strong>
                <div>Good morning hello! 😸</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">bottom-left</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="bottom-left-tip"
                position="bottom-left"
            >
                <strong>bottom-left</strong>
                <div>Woah, can you see me? 😅</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">bottom-right</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="bottom-right-tip"
                position="bottom-right"
            >
                <strong>bottom-right</strong>
                <div>IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">left-middle</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="left-middle-tip"
                position="left-middle"
            >
                <strong>left-middle</strong>
                <div>Do you remember the other half of 23? 💭</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">right-middle</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="right-middle-tip"
                position="right-middle"
            >
                <strong>right-middle</strong>
                <div>Happy new year 2018! 🎉 🎉 🎉</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">top-center</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="top-center-tip"
                position="top-center"
            >
                <strong>top-center</strong>
                <div>You are the dancing queen / king 👑</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">top-left</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="top-left-tip"
                position="top-left"
            >
                <strong>top-left</strong>
                <div>wake me up before you go-go 🌞</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">top-right</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="top-right-tip"
                position="top-right"
            >
                <strong>top-right</strong>
                <div>here comes the sun dudududu ⛅️</div>
            </Tooltip>
        </div>

        <h2 className="cmds-heading-title">Tooltip width</h2>
        <h3 className="cmds-heading-sub-title">Default (268px)</h3>
        <div style={tooltipExample}>
            <Tooltip id="width-default-tip">
                <strong>Weezer</strong>
                <div>An American rock band formed in Los Angeles in 1992 🎸</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">50px</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="width-50-tip"
                width="50"
            >
                <p><strong>naughty</strong></p>
                <div>
                    Hi! 🍬🍭🍫
                </div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">450px</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="width-450-tip"
                width="450"
            >
                <p><strong>Neil Gaiman</strong></p>
                <div>
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </div>
            </Tooltip>
        </div>
    </React.Fragment>
);

export {TooltipStyles};

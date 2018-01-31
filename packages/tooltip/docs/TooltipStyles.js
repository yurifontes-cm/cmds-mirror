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
    <div>
        <p>Hover over the bold text in each area to show the tooltip.</p>

        <h2>Default</h2>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>Island in the Sun</strong>
                <Tooltip>
                    🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝 🏝
                </Tooltip>
            </div>
        </div>

        <h2>Always active</h2>
        <div style={tooltipExample}>
            <p>The lead singer of <div className="cmds-tooltip-wrapper">
                <strong>Weezer</strong>
                <Tooltip
                    cssControlled={false}
                    isActive={true}
                >An American rock band formed in Los Angeles in 1992 🎸</Tooltip>
            </div> is Rivers Cuomo.</p>
        </div>

        <h2>More than one paragraph</h2>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>Island in the Sun</strong>
                <Tooltip>
                    <p>On an island in the sun<br />
                    We’ll be playing and having fun<br />
                    And it makes me feel so fine<br />
                    I can’t control my brain</p>
                    <p>When you’re on a golden sea<br />
                    You don’t need no memory<br />
                    Just a place to call your own<br />
                    As we drift into the zone</p>
                </Tooltip>
            </div>
        </div>

        <h2>Inline text</h2>
        <div style={tooltipExample}>
            <p>The lead singer of <div className="cmds-tooltip-wrapper">
                <strong>Weezer</strong>
                <Tooltip>An American rock band formed in Los Angeles in 1992 🎸</Tooltip>
            </div> is Rivers Cuomo.</p>
        </div>

        <h2>Tooltip position</h2>
        <h3>default (bottom-center)</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>bottom-center</strong>
                <Tooltip>Good morning hello! 😸</Tooltip>
            </div>
        </div>

        <h3>bottom-left</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>bottom-left</strong>
                <Tooltip position="bottom-left">Woah, can you see me? 😅</Tooltip>
            </div>
        </div>

        <h3>bottom-right</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>bottom-right</strong>
                <Tooltip position="bottom-right">IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</Tooltip>
            </div>
        </div>

        <h3>left-middle</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>left-middle</strong>
                <Tooltip position="left-middle">Do you remember the other half of 23? 💭</Tooltip>
            </div>
        </div>

        <h3>right-middle</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>right-middle</strong>
                <Tooltip position="right-middle">Happy new year 2018! 🎉 🎉 🎉</Tooltip>
            </div>
        </div>

        <h3>top-center</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>top-center</strong>
                <Tooltip position="top-center">You are the dancing queen / king 👑</Tooltip>
            </div>
        </div>

        <h3>top-left</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>top-left</strong>
                <Tooltip position="top-left">wake me up before you go-go 🌞</Tooltip>
            </div>
        </div>

        <h3>top-right</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>top-right</strong>
                <Tooltip position="top-right">here comes the sun dudududu ⛅️</Tooltip>
            </div>
        </div>

        <h2>Tooltip width</h2>
        <h3>Default (268px)</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <strong>Weezer</strong>
                <Tooltip>An American rock band formed in Los Angeles in 1992 🎸</Tooltip>
            </div>
        </div>

        <h3>50px</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <p><strong>naughty</strong></p>
                <Tooltip width="50">
                    Hi! 🍬🍭🍫
                </Tooltip>
            </div>
        </div>

        <h3>450px</h3>
        <div style={tooltipExample}>
            <div className="cmds-tooltip-wrapper">
                <p><strong>Neil Gaiman</strong></p>
                <Tooltip width="450">
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </Tooltip>
            </div>
        </div>
    </div>
);

export {TooltipStyles};

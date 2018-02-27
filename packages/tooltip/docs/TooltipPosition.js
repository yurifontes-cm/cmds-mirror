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

const TooltipPosition = () => (
    <React.Fragment>
        <p>Hover over the bold text in each area to show the tooltip.</p>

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
                isInline={false}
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
                isInline={false}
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
                isInline={false}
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
                isInline={false}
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
                isInline={false}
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
                isInline={false}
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
                isInline={false}
                position="top-right"
            >
                <strong>top-right</strong>
                <div>here comes the sun dudududu ⛅️</div>
            </Tooltip>
        </div>
    </React.Fragment>
);

export {TooltipPosition};

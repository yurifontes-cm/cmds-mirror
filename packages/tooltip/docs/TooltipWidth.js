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

const TooltipWidth = () => (
    <React.Fragment>
        <p>Hover over the bold text in each area to show the tooltip.</p>

        <h2 className="cmds-heading-title">Tooltip width</h2>
        <h3 className="cmds-heading-sub-title">Default (268px)</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="width-default-tip"
                isInline={false}
            >
                <strong>Weezer</strong>
                <div>An American rock band formed in Los Angeles in 1992 🎸</div>
            </Tooltip>
        </div>

        <h3 className="cmds-heading-sub-title">50px</h3>
        <div style={tooltipExample}>
            <Tooltip
                id="width-50-tip"
                isInline={false}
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
            </Tooltip>
        </div>
    </React.Fragment>
);

export {TooltipWidth};

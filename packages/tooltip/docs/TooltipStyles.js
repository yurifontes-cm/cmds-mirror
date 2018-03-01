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

        <h2 className="cmds-heading-title">Always active</h2>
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
                <span>An American rock band formed in Los Angeles in 1992 🎸</span>
            </Tooltip> is Rivers Cuomo.</p>
        </div>
    </React.Fragment>
);

export {TooltipStyles};

import React from 'react';
import {Tooltip} from '../src/Tooltip';
import {TooltipPopover} from '../src/TooltipPopover';

const tooltipSlot = () => (
    <div>
        <div style={{marginBottom: '5.5rem'}}>
            <h2 className="cmds-font-size--large">Tooltip using tooltipSlot and tooltipTriggerSlot</h2>
            <Tooltip
                id="tooltip-slot-isactive"
                isInline={true}
                position="bottom-center"
                tooltipSlot={
                    <div>I never thought you were a dancer 💃🏻</div>
                }
                tooltipTriggerSlot={
                    <p><strong>Hover me for tooltipSlot</strong></p>
                }
            />
        </div>
        <div style={{marginBottom: '5.5rem'}}>
            <h2 className="cmds-font-size--large">Same as above, using isActive true</h2>
            <Tooltip
                id="tooltip-slot-isactive"
                isInline={true}
                isActive={true}
                position="bottom-center"
                tooltipSlot={
                    <div>It doesn’t really look like fun</div>
                }
                tooltipTriggerSlot={
                    <p><strong>Hover me for tooltipSlot</strong></p>
                }
            />
        </div>
        <div style={{marginBottom: '5.5rem'}}>
            <h2 className="cmds-font-size--large">right middle position</h2>
            <Tooltip
                id="tooltip-slot-right-middle"
                isInline={true}
                isActive={true}
                position="right-middle"
                tooltipSlot={
                    <div>
                        <p>Well you started out as a stranger</p>
                        <p>Foolish behaviour brought us together 🎵</p>
                    </div>
                }
                tooltipTriggerSlot={
                    <p><strong>I have right-middle tooltipSlot</strong></p>
                }
            />
        </div>
        <div style={{marginTop: '6rem', marginBottom: '5.5rem', marginLeft: '10rem'}}>
            <h2 className="cmds-font-size--large">width specified</h2>
            <Tooltip
                id="tooltip-slot-right-middle"
                isInline={true}
                isActive={true}
                width="500px"
                tooltipSlot={
                    <div>
                        <p><strong>width 500px</strong></p>
                        <p>Lean in close and don’t let go</p>
                        <p>Well you started out a stranger</p>
                        <p>Foolish behaviour brought us together 🎵</p>
                        <p>Could have ran away scared</p>
                        <p>But somewhere out there</p>
                        <p>Foolish behaviour seems right</p>
                    </div>
                }
                tooltipTriggerSlot={
                    <p><strong>width 500</strong></p>
                }
            />
        </div>
    </div>
);

const tooltipSlotExamples = [
    {
        name: 'Default',
        category: 'tooltipSlot',
        component: tooltipSlot
    }
];

export {tooltipSlotExamples};
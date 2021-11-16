import React from 'react';
import {TooltipControlled} from '../src/TooltipControlled';
import {InfoIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';


const PopoverContent = () => {
    return (<React.Fragment>This is tooltip content</React.Fragment>);
}

const DefaultControlledTooltip = () => {
    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '80vh'}}>
            <div>
                <TooltipControlled
                    id="default"
                    tooltipSlot={<PopoverContent />}
                    buttonSlot={<IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>}
                />
            </div>
        </div>
    )
}

const TooltipControlledInfotip = () => {
    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '80vh'}}>
            <div>
                <TooltipControlled
                    id="default"
                    type="infotip"
                    tooltipSlot={<PopoverContent />}
                    buttonSlot={<IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <InfoIcon size="16" />
                    </IconButton>}
                />
            </div>
        </div>
    )
}

const TooltipControlledWideButton = () => {
    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '80vh'}}>
            <div>
                <TooltipControlled
                    id="default"
                    tooltipSlot={<PopoverContent />}
                    buttonSlot={<IconButton
                        id="tooltip-trigger"
                        iconTitle="Close this thing"
                    >
                        <button>A wide button</button>
                    </IconButton>}
                />
            </div>
        </div>
    )
}


const tooltipControlledExamples = [
    {
        name: 'Default',
        category: 'Controlled',
        component: DefaultControlledTooltip,
    },
    {
        name: 'Info tip',
        category: 'Controlled',
        component: TooltipControlledInfotip,
    },
    {
        name: 'Tooltip with wide button',
        category: 'Controlled',
        component: TooltipControlledWideButton,
    },
];

export {tooltipControlledExamples};

import React from 'react';
import {TooltipControlled} from '../src/TooltipControlled';
import {InfoIcon} from '@cmds/icon';

// TODO: test with CMDS ButtonIcon
const ButtonWithIcon = (buttonProps) => {

    const onButtonPress = () => {
        console.log('button pressed');
    }

    return (<button onClick={onButtonPress} {...buttonProps}><InfoIcon size="16" /></button>)
}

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
                    buttonSlot={<ButtonWithIcon />}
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
];

export {tooltipControlledExamples};

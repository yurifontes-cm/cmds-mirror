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
    return (<React.Fragment>What the fuck</React.Fragment>);
}

const DefaultControlledTooltip = () => {
    return (
        <div>
            <TooltipControlled
                id="default"
                tooltipSlot={<PopoverContent />}
                buttonSlot={<ButtonWithIcon />}
            />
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

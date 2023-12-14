import React, {PureComponent} from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const AddIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon viewBox="0 0 24 24" {...rest}>
            <path
                stroke={parsedColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14M5 12h14"
            />
        </Icon>
    );
}

export {AddIcon};
/* eslint-disable max-len */

import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const VisibleIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {
    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            fill="none"
            viewBox="0 0 24 24"
            stroke={parsedColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...rest}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        </Icon>
    );
};

export {VisibleIcon};

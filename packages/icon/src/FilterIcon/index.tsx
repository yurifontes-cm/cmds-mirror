import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const FilterIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            fill="none"
            viewBox="0 -2 18 18"
            stroke={parsedColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...rest}
        >
            <path d="M17.3332 0.5H0.666504L7.33317 8.38333V13.8333L10.6665 15.5V8.38333L17.3332 0.5Z" />
        </Icon>
    );
}

export {FilterIcon};
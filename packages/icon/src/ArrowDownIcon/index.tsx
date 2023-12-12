import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

const ArrowDownIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            viewBox="0 0 8 4"
            color={parsedColor}
            {...rest}
        >
            <path
                d="M0 0l4 4 4-4"
                fillRule="evenodd"
            />
        </Icon>
    );
}

export {ArrowDownIcon};

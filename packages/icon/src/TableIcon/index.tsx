import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const TableIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {
    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            fill="none"
            stroke={parsedColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            {...rest}>
            <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
        </Icon>
    );
};

export {TableIcon};

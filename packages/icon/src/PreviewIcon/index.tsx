import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const PreviewIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {
    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon fill="none" viewBox="0 0 24 24" {...rest}>
            <rect
                x="2"
                y="3"
                width="20"
                height="14"
                rx="2"
                ry="2"
                stroke={parsedColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M8 21h8M12 17v4"
                stroke={parsedColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
};

export {PreviewIcon};

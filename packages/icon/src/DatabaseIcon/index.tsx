import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const DatabaseIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {
    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            fill="none"
            stroke={parsedColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 20 20"
            {...rest}>
            <path
                d="M10 6.6665C14.1421 6.6665 17.5 5.54722 17.5 4.1665C17.5 2.78579 14.1421 1.6665 10 1.6665C5.85786 1.6665 2.5 2.78579 2.5 4.1665C2.5 5.54722 5.85786 6.6665 10 6.6665Z"
                stroke={parsedColor}
            />
            <path d="M17.5 10C17.5 11.3833 14.1667 12.5 10 12.5C5.83333 12.5 2.5 11.3833 2.5 10" stroke={parsedColor} />
            <path
                d="M2.5 4.1665V15.8332C2.5 17.2165 5.83333 18.3332 10 18.3332C14.1667 18.3332 17.5 17.2165 17.5 15.8332V4.1665"
                stroke={parsedColor}
            />
        </Icon>
    );
};

export {DatabaseIcon};

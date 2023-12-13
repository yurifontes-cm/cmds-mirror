import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
    color?: string;
}

const EmailIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            viewBox="0 0 24 24"
            {...rest}
            fill="none"
        >
            <path
                d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                stroke={parsedColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M22 6l-10 7L2 6"
                stroke={parsedColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
}


export {EmailIcon};
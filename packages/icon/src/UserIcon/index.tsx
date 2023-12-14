import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const UserIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon color="none" viewBox="0 0 23 23" fill="none" {...rest}>
            <path
                d="M20 20v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 10a4 4 0 100-8 4 4 0 000 8z"
                stroke={parsedColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Icon>
    );
}

export {UserIcon};

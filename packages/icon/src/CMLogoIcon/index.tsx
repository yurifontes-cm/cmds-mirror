import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

const CMLogoIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            viewBox="0 0 24 24"
            {...rest}
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 4.917a.93.93 0 011.466-.748l9.41 6.583L.002 19.665 0 4.917zm0 15.007L22.553 4.166A.92.92 0 0124 4.903v14.495a.918.918 0 01-.919.917H.751a.916.916 0 01-.751-.39z"
                fill={parsedColor}
        />
        </Icon>
    );
}

export {CMLogoIcon};

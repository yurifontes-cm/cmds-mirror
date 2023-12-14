import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize,
}

const ResetIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon
            color={parsedColor}
            viewBox="0 0 10 10"
            {...rest}
        >
            <path d="M10 4H8.34A3.48 3.48 0 0 0 6.2 1.71L6 1.66V0H4v1.65A3.49 3.49 0 0 0 1.71 3.8V4H0v2h1.66A3.48 3.48 0 0 0 3.8 8.29l.2.05V10h2V8.35A3.49 3.49 0 0 0 8.29 6.2V6H10zM6.88 5.68a2 2 0 1 1-.07-1.53 2 2 0 0 1 .07 1.53z" />
        </Icon>
    );
}

export {ResetIcon};

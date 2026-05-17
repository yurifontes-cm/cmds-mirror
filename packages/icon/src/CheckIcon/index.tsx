import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    size: IconSize;
}

const CheckIcon = ({color = 'currentColor', colorPreset, ...rest}: Props) => {
    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    return (
        <Icon viewBox="0 0 17 17" color={parsedColor} {...rest}>
            <path d="M6.202 9.794L3.287 7.399 2 8.487l5.036 5.37C7.903 11.53 10.648 6.98 14 3.748L13.691 3c-3.65 2.347-6.3 5.308-7.49 6.794z" />
        </Icon>
    );
};

export {CheckIcon};

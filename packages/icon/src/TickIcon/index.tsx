import React from 'react';
import {colorPresetMapping} from '../Icon/colorPresetMapping';
import classNames from 'classnames';
import './TickIcon.scss';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';

interface Props extends BaseIconProps {
    isActive?: boolean;
    size: IconSize;
}

const TickIcon = ({isActive = true, color = 'currentColor', colorPreset, ...rest}: Props) => {

    const parsedColor = colorPreset ? colorPresetMapping[colorPreset] : color;

    const classList = classNames(
        {
            'cmds-icon-wrapper': true,
            'cmds-icon-wrapper--tick': true,
            'is-active': isActive,
        }
    );

    return (
        <span className={classList}>
            <Icon {...rest} viewBox="0 0 54 54">
                <circle
                    stroke={parsedColor}
                    className="cmds-icon-tick__path cmds-icon-tick__circle"
                    cx="27"
                    cy="27"
                    fill="none"
                    r="25"
                />
                <path
                    stroke={parsedColor}
                    className="cmds-icon-tick__path cmds-icon-tick__check"
                    d="M14.1 27.2l7.1 7.2 16.7-16.8"
                    fill="none"
                />
            </Icon>
        </span>
    );
}

export {TickIcon};
import React, {SVGProps} from 'react';
import classNames from 'classnames';
import {colorPresetMapping} from './colorPresetMapping';
import './Icon.scss';

export type IconSize =
    | '8'
    | '16'
    | '20'
    | '24'
    | '28'
    | '32'
    | '40'
    | '64'
    | 'tiny'
    | 'small'
    | 'base'
    | 'medium'
    | 'x-large';

export type IconPresetColors = 'status-success' | 'status-error' | 'status-warning' | 'status-info' | 'brand';

export interface BaseIconProps {
    /** Allows you to override the existing behaviour of currentColor. */
    color?: string;
    /** Setting this will use one of our preset colours instead of the color provided in `color` */
    colorPreset?: 'status-success' | 'status-error' | 'status-warning' | 'status-info' | 'brand';
    /** A label to describe the Icon. */
    label?: string;
    /** Signals if the icon’s SVG is an inline element. */
    isInlineBlock?: boolean;
    /** Ensures the icon can not be smaller than the dimensions given */
    isExactSize?: boolean;
    /** Allows you to choose from a number of standard sizes. */
    size?:
        | '8'
        | '16'
        | '20'
        | '24'
        | '28'
        | '32'
        | '40'
        | '64'
        | 'tiny'
        | 'small'
        | 'base'
        | 'medium'
        | 'x-large'
        | string;
}

interface IconProps extends BaseIconProps {
    /** SVG viewbox. */
    viewBox: string;
    /** Contents of the Icon, used for custom icons with `<Icon>` wrapper. */
    children: React.ReactNode;
    /** Allows for the ability to add a classname to the icon usually for naming */
    className?: string;
}

const Icon = ({
    className = '',
    color = 'currentColor',
    colorPreset,
    size = 'small',
    label,
    viewBox,
    isInlineBlock,
    children,
    isExactSize = false,
    ...rest
}: IconProps & SVGProps<SVGSVGElement>) => {
    const iconSizes = ['8', '16', '20', '24', '28', '32', '40', '64', 'tiny', 'small', 'base', 'medium', 'x-large'];

    const isStandardSize = iconSizes.includes(size);

    const iconStyles = {
        height: size,
        width: size,
    };

    return (
        <svg
            aria-hidden="true"
            aria-label={label}
            className={classNames('cmds-icon', {
                [`cmds-icon--size-${size}`]: isStandardSize,
                'cmds-icon--block': !isInlineBlock,
                'cmds-icon--size-custom': !isStandardSize,
                'cmds-icon--is-exact-size': isExactSize,
                [className]: Boolean(className),
            })}
            focusable="false"
            fill={color}
            viewBox={viewBox}
            style={!isStandardSize && size ? iconStyles : {}}
            xmlns="http://www.w3.org/2000/svg"
            {...rest}>
            {children}
        </svg>
    );
};

export {Icon};

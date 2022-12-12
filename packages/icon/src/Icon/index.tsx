import React, {PureComponent, SVGProps} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Icon.scss';

export type IconSize = '8' | '16' | '20' | '24' | '28' | '32' | '64' | 'tiny' | 'small' | 'base' | 'medium' | 'x-large';

export interface BaseIconProps {
    /** Allows you to override the existing behaviour of currentColor. */
    color?: string;
    /** A label to describe the Icon. */
    label?: string;
    /** Signals if the icon’s SVG is an inline element. */
    isInlineBlock?: boolean;
    /** Ensures the icon can not be smaller than the dimensions given */
    isExactSize?: boolean;
    /** Allows you to choose from a number of standard sizes. */
    size: '8' | '16' | '20' | '24' | '28' | '32' | '64' | 'tiny' | 'small' | 'base' | 'medium' | 'x-large' | string;
}

interface IconProps extends BaseIconProps {
    /** SVG viewbox. */
    viewBox: string;
    /** Contents of the Icon, used for custom icons with `<Icon>` wrapper. */
    children: React.ReactNode;
}

class Icon extends PureComponent<IconProps & SVGProps<SVGSVGElement>> {
    static defaultProps = {
        color: 'currentColor',
        size: 'small',
    };

    render() {
        const {
            color,
            label,
            size,
            viewBox,
            isInlineBlock,
            children,
            isExactSize = false,
            ...props
        } = this.props;

        const iconSizes = [
            '8', '16', '20', '24', '28', '32', '64', 'tiny', 'small', 'base', 'medium', 'x-large',
        ];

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
                    'cmds-icon--is-exact-size': isExactSize,
                })}
                focusable="false"
                fill={color}
                viewBox={viewBox}
                style={!isStandardSize && size ? iconStyles : {}}
                xmlns="http://www.w3.org/2000/svg"
                {...props}>
                {children}
            </svg>
        );
    }
}

export {Icon};

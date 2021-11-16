import React, {PureComponent, SVGProps} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Icon.scss';

export type IconSize = '8' | '16' | '20' | '24' | '28' | '32' | '64' | 'tiny' | 'small' | 'base' | 'medium' | 'x-large';

export interface BaseIconProps {
    color?: string;
    label?: string;
    isInlineBlock?: boolean;
}

interface IconProps extends BaseIconProps {
    viewBox: string;
    size: IconSize | string;
    children: React.ReactNode;
}

class Icon extends PureComponent<IconProps & SVGProps<SVGSVGElement>> {
    static propTypes = {
        /** Allows you to override the existing behaviour of currentColor. */
        color: PropTypes.string,
        /** Makes SVG back to inline element. */
        isInlineBlock: PropTypes.bool,
        /** A label to describe the Icon. */
        label: PropTypes.string,
        /** Allows you to choose from a number of standard sizes. */
        size: PropTypes.oneOfType([PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'x-large']), PropTypes.string]),
        /** SVG viewbox. */
        viewBox: PropTypes.string,
    };

    static defaultProps = {
        color: 'currentColor',
        size: 'small',
    };

    render() {
        const {color, label, size, viewBox, isInlineBlock, children, ...props} = this.props;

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

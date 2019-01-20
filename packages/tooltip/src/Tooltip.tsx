import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tooltip.scss';

type Position = 'bottom-center' | 'bottom-left' | 'bottom-right' | 'left-middle' | 'right-middle' | 'top-center' | 'top-left' | 'top-right';

interface ToolTipVisibilityStyle {
    cssControlled: boolean;
    isActive?: boolean;
    offset?: number;
    position: Position;
}

interface DirectionDictionary {
    [key: string]: object;
}

const generateTooltipVisibilityStyle = ({cssControlled, isActive, offset, position}: ToolTipVisibilityStyle) => {
    const getPositionDirection = () => {
        if (!offset) {
            return {};
        }

        const directions: DirectionDictionary = {
            'top-left': {left: [`${offset}px`]},
            'bottom-left': {left: [`${offset}px`]},
            'bottom-right': {right: [`${offset}px`]},
            'top-right': {right: [`${offset}px`]}
        };

        return directions[position] || {};
    };

    const getJavaScriptTooltipStyle = () => {
        if (cssControlled) {
            return {};
        }
        return {
            display: isActive ? 'block' : 'none'
        };
    };

    const offsetStyleMap = getPositionDirection();

    const javaScriptControlledStyleMap = getJavaScriptTooltipStyle();

    const tooltipStyles = {...offsetStyleMap, ...javaScriptControlledStyleMap};

    return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : {};
};

interface Props {
    children: React.ReactElement<HTMLElement>[] | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[] | string;
    className?: string;
    cssControlled: boolean;
    id: string;
    isActive?: boolean;
    isInline: boolean;
    offset?: number;
    position: Position;
    width?: number;
}

/**
 * A tooltip is a type of popup that provides descriptive or advisory text, for example, a “hint” or “tip”, to a piece of text or a button.
 * By default, it is controlled by CSS on hover.
 *
 * ### Usage
 *
 * Tooltip content should only be about one line in length. Avoid using a new line to insert the component, as this will remove the
 * surrounding whitespace. Make sure the opening bracket and closing bracket of the block are on the same line (see code from first
 * example).
 */
class Tooltip extends PureComponent<Props> {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Allows you to extend the classes of the component.
         */
        className: PropTypes.string,
        /**
         * Determines if the tooltip is controlled by CSS on hover. Set to `{false}` and use the `isActive` prop to make the tooltip either
         * always visible, or always hidden.
         */
        cssControlled: PropTypes.bool,
        /**
         * A unique identifier for the component. It is recommended to suffix the `id` with `-tip`.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the tooltip is active and always visible.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the tooltip is inline, i.e. within a paragraph of text.
         */
        isInline: PropTypes.bool,
        /**
         * Applies a pixel value offset for the tooltip. Can be a negative or positive integer. Only applicable if `position` is set to
         * `bottom-left`, `bottom-right`, `top-left` or `top-right` and will apply on the horizontal axis from the direction the `position`
         * suggests, i.e. `top-right` means that `offset={3}` will apply the offset from the right to the left.
         */
        offset: PropTypes.number,
        /**
         * Specifies the position of the tooltip relative to the target element.
         */
        position: PropTypes.oneOf([
            'bottom-center',
            'bottom-left',
            'bottom-right',
            'left-middle',
            'right-middle',
            'top-center',
            'top-left',
            'top-right'
        ]),
        /**
         * Sets the width of the tooltip. Provide a pixel value and it will be converted to `rem` automatically. The default size is 268
         * pixels.
         */
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    };

    static defaultProps = {
        cssControlled: true,
        isInline: true,
        position: 'bottom-center',
    };

    convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {children, className, cssControlled, id, isActive, isInline, offset, position, width} = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

        const classList = classNames(
            {
                'cmds-tooltip': true,
                [`cmds-tooltip--${position}`]: position
            },
            className
        );

        const tooltipStyle = width ? {
            width: this.convertPxToRem(width)
        } : {};

        const Tag = isInline ? 'span' : 'div';

        const toolTipStyle = generateTooltipVisibilityStyle({
            cssControlled,
            isActive,
            offset,
            position
        });

        return (
            <dfn className={classList}>
                {React.Children.map(children, (child, i) => {
                    if (i === 0) {
                        return (
                            <Tag aria-describedby={id}
                                className="cmds-tooltip__trigger"
                                tabIndex={(cssControlled && !isActive) ? 0 : undefined}
                            >
                                {child}
                            </Tag>
                        );
                    }
                    if (i === childrenArray.length - 1) {
                        return (
                            <Tag className="cmds-tooltip__inner" style={toolTipStyle}>
                                <Tag className="cmds-tooltip__box" id={id} role="tooltip" style={tooltipStyle}>
                                    <span aria-hidden={true} className="cmds-tooltip__arrow" />
                                    {child}
                                </Tag>
                            </Tag>
                        );
                    }
                    return child;
                })}
            </dfn>
        );
    }
}

export {Tooltip};

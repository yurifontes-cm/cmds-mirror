import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tooltip.scss';

const generateTooltipVisibilityStyle = ({cssControlled, isActive, offset, position}) => {

    const getPositionDirection = position => {
        if (!offset) {
            return {};
        }
        const directions = {
            'top-left': {left: [`${offset}px`]},
            'bottom-left': {left: [`${offset}px`]},
            'bottom-right': {right: [`${offset}px`]},
            'top-right': {right: [`${offset}px`]},
        }
        return directions[position] || {};
    }

    const getJavaScriptTooltipStyle = () => {
        if (cssControlled) {
            return {};
        }
        return {
            display: isActive ? 'block' : 'none'
        }
    }

    const offsetStyleMap = getPositionDirection(position);

    const javaScriptControlledStyleMap = getJavaScriptTooltipStyle();

    const tooltipStyles = {...offsetStyleMap, ...javaScriptControlledStyleMap};

    return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : null;
};

/**
 * A tooltip is a type of popup that provides descriptive or advisory text, for example, a “hint” or “tip”, to a piece of text or a button.
 * By default, it is controlled by CSS on hover.
 *
 * ### Usage
 *
 * Tooltip content should only be about one line in length. Avoid using a new line to insert the component, as this will remove the surrounding whitespace. Make sure the opening bracket and closing bracket of the block are on the same line (see code from first example).
 */
class Tooltip extends PureComponent {
    constructor(props){
        super(props);

        const {
            cssControlled,
            isActive,
            offset,
            position,
        } = props;

        this.tooltipVisibilityStyle = generateTooltipVisibilityStyle({
            cssControlled,
            isActive,
            offset,
            position,
        });
    }

    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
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
            'top-right',
        ]),
        /**
         * Sets the width of the tooltip. Provide a pixel value and it will be converted to `rem` automatically. The default size is 268
         * pixels.
         */
        width: PropTypes.oneOfType([
            PropTypes.string,
            PropTypes.number,
        ]),
    };

    static defaultProps = {
        cssControlled: true,
        isInline: true,
        position: 'bottom-center',
    }

    convertPxToRem = pxVal => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {
            children,
            className,
            cssControlled,
            generateTooltipVisibilityStyle,
            id,
            isActive,
            isInline,
            offset,
            position,
            width,
        } = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

        const classList = classNames({
            'cmds-tooltip': true,
            [`cmds-tooltip--${position}`]: position,
        }, className);

        const tooltipStyle = {
            width: this.convertPxToRem(width),
        };

        const Tag = isInline ? 'span' : 'div';

        return (
            <dfn className={classList}>
                {React.Children.map(children, (child, i) => {
                    if (i === 0) {
                        return (
                            <Tag aria-describedby={id}
                                className="cmds-tooltip__trigger"
                                tabIndex="0"
                            >
                                {child}
                            </Tag>
                        );
                    }
                    if (i === childrenArray.length - 1) {
                        return (
                            <Tag
                                className="cmds-tooltip__inner"
                                style={this.tooltipVisibilityStyle}
                            >
                                <Tag
                                    className="cmds-tooltip__box"
                                    id={id}
                                    role="tooltip"
                                    style={tooltipStyle}
                                >
                                    <span
                                        aria-hidden={true}
                                        className="cmds-tooltip__arrow"
                                    />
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

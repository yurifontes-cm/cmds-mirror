import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tooltip.scss';

/**
 * A tooltip is a type of popup that provides descriptive or advisory text, for example, a “hint” or “tip”, to a piece of text or a button.
 *
 * By default, the tooltip is controlled by CSS on hover. This can be turned off. For the tooltip to always show, the property `isActive`
 * needs to be set to `true`.
 *
 * ## 💭 Using a tooltip
 *
 * To use this component, you need to use the class `cmds-tooltip-wrapper` to wrap both the tooltip component and the target element.
 * The target element must be the first child of the wrapper, immediately followed by the Tooltip.
 *
 * For accessibility purposes, a unique `id` must always be specified and this same id should be used for an `aria-describedby` attribute on
 * the target element:
 *
 * ```html
 * <div class="cmds-tooltip-wrapper">
 *     <span aria-describedby="help-tip">Hover over me</span>
 *     <Tooltip id="help-tip">Hey I’m just a little tooltip! 👋</Tooltip>
 * </div>
 * ```
 *
 * **N.B.:** When the target element is part of a sentence, avoid using a new line to insert the tooltip wrapper, as this will remove the
 * surrounding whitespace. Make sure the opening bracket and closing bracket of the block are on the same line:
 *
 * ```html
 * <p>The lead singer of <div class="cmds-tooltip-wrapper">
 *     <span aria-describedby="weezer-tip">Weezer</span>
 *     <Tooltip id="weezer-tip">An American rock band formed in Los Angeles in 1992 🎸</Tooltip>
 * </div> is Rivers Cuomo.</p>
 * ```
 *
 * The value of the `position` property describes the position of the tooltip relative to the target element. The default value is
 * `bottom-center`.
 *
 */

class Tooltip extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Determines if the tooltip is controlled by CSS on hover. If `true`, a target element must be used to action the tooltip and the
         * class `cmds-tooltip-wrapper` must be used to wrap both the Tooltip component and the element.
         */
        cssControlled: PropTypes.bool,
        /**
         * A unique identifier for the tooltip, to assist with ARIA attributes. The string used for this id needs to also be added to the
         * target element as an `aria-describedby` attribute.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the target component is inline.
         */
        inline: PropTypes.bool,
        /**
         * Signals if the tooltip is active and always visible. The class `cmds-tooltip-wrapper` must be used to wrap both the Tooltip
         * component and the target element.
         */
        isActive: PropTypes.bool,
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
        inline: false,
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
            id,
            inline,
            isActive,
            position,
            width,
        } = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

        const classList = classNames({
            'cmds-tooltip': true,
            [`cmds-tooltip--${position}`]: position,
        }, className);

        const isInline = () => {
            return (inline) ? (
                {display: 'inline-block'}
            ) : null;
        };

        const tooltipStyle = {
            width: this.convertPxToRem(width),
        };

        const tooltipVisible = () => {
            if (!cssControlled && isActive) {
                return (
                    {display: 'block'}
                );
            }
            if (!cssControlled && !isActive) {
                return (
                    {display: 'none'}
                );
            }
            return null;
        };

        return (
            <div
                className={classList}
                style={isInline()}
            >
                {React.Children.map(children, (child, i) => {
                    if (i === 0) {
                        return (
                            <div aria-describedby={id}>
                                {child}
                            </div>
                        );
                    }
                    if (i === childrenArray.length - 1) {
                        return (
                            <div
                                className="cmds-tooltip__inner"
                                style={tooltipVisible()}
                            >
                                <div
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
                                </div>
                            </div>
                        );
                    }
                    return child;
                })}
            </div>
        );
    }
}

export {Tooltip};

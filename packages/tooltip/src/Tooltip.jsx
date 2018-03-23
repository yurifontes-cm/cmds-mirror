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
 * The tooltip is used inline by default. To override this, set `isInline` to `false`.
 *
 * ## 💭 Using a tooltip
 *
 * For accessibility purposes, a unique `id` must always be specified.
 *
 * The value of the `position` property describes the position of the tooltip relative to the target element. The default value is
 * `bottom-center`.
 *
 * ### Common scenario
 *
 * The most common use of a tooltip is within the text of a sentence. You need to include a target element and a `span` containing the
 * tooltip content. Tooltips are generally used to provide hint or further, but succinct, explanation to a term within a sentence. For this
 * reason, the tooltip content should only be one line in length.
 *
 * The target element must be the first child of the component, immediately followed by the tooltip content. Avoid using a new line to
 * insert the component, as this will remove the surrounding whitespace. Make sure the opening bracket and closing bracket of the block are
 * on the same line:
 *
 * ```html
 * <p>The lead singer of <Tooltip id="weezer-tip">
 *     <span>Weezer</span>
 *     <span>An American rock band formed in Los Angeles in 1992 🎸</span>
 * </Tooltip> is Rivers Cuomo.</p>
 * ```
 *
 * ### Multiple paragraphs in a tooltip
 *
 * To use multiple paragraphs in a tooltip, the Tooltip component must be on its own and not inline. `isInline` must also be set to `false`.
 *
 * ```html
 * <Tooltip id="help-tip">
 *     <p>Hover over me</p>
 *     <div>Hey I’m just a little tooltip! 👋</div>
 * </Tooltip>
 * ```
 *
 */

class Tooltip extends PureComponent {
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
         * A unique identifier for the tooltip, to assist with ARIA attributes. It is recommended to suffix the `id` with `-tip`.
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
            isActive,
            isInline = true,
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
                                style={tooltipVisible()}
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

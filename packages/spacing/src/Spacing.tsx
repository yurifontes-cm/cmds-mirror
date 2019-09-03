import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spacing.scss';

interface Props {
    size?: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
    insideHorizontalSize?: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
    insideVerticalSize?: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
    outsideSize?: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
    childrenSize?: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
    type?: 'inside' | 'inside-horizontal' | 'inside-vertical' | 'outside' | 'children';
    children: React.ReactNode | React.ReactNode[];
}

/**
 * Spacing is used to wrap content and apply spacing inside or outside of that content. It can also be used to apply outside spacing to its
 * children.
 */
class Spacing extends PureComponent<Props> {
    static propTypes = {
        /**
         * Adds spacing to the inside of the content on the left and right sides.
         */
        insideHorizontalSize: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Adds spacing to the inside of the content on the top and bottom.
         */
        insideVerticalSize: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Adds spacing to the bottom of the content only.
         */
        outsideSize: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
        /**
         * Adds spacing between child elements.
         */
        childrenSize: PropTypes.oneOf([
            'tiny',
            'small',
            'base',
            'medium',
            'large',
            'x-large',
            'xx-large',
            'none',
        ]),
    };

    static defaultProps = {
        insideHorizontalSize: 'none',
        insideVerticalSize: 'none',
    };

    render() {
        const {
            children,
            insideHorizontalSize,
            insideVerticalSize,
            outsideSize,
            childrenSize,
        } = this.props;

        const singleDirectionSize = insideVerticalSize || insideHorizontalSize;

        const formatInsideSize = (vertical: string, horizontal: string) => {

            // requires checking for `none` to differentiate between vertical and horizontal applications of `none`
            if (vertical === 'none') {
                return 'vertical-none';
            } else if (horizontal === 'none') {
                return 'horizontal-none';
            } else if (vertical === horizontal) {
                // return the first value if they are the same, so the class is not named something like `*-small-small`.
                return vertical;
            } else {
                return vertical + '-' + horizontal;
            }
        }

        const classList = classNames({
            [`cmds-spacing--inside-${formatInsideSize(insideVerticalSize, insideHorizontalSize)}`]: singleDirectionSize,
            [`cmds-spacing--outside-${outsideSize}`]: outsideSize,
            [`cmds-spacing--children-${childrenSize}`]: childrenSize,
        });

        return <div className={classList}>{children}</div>;
    }
}

export {Spacing};

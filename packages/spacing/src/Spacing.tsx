import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spacing.scss';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

interface Props {
    bottomSize?: Sizes;
    topSize?: Sizes;
    leftSize?: Sizes;
    rightSize?: Sizes;
    insideHorizontalSize?: Sizes;
    insideVerticalSize?: Sizes;
    insideSize?: Sizes;
    outsideSize?: Sizes;
    childrenSize?: Sizes;
    children: React.ReactNode | React.ReactNode[];
    size?: Sizes;
    type?: 'inside' | 'inside-horizontal' | 'inside-vertical' | 'outside' | 'children';
}

class Spacing extends PureComponent<Props> {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Adds spacing to a single side. Top.
         */
        topSize: PropTypes.oneOf([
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
         * Adds spacing to a single side. Right.
         */
        rightSize: PropTypes.oneOf([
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
         * Adds spacing to a single side. Bottom.
         */
        bottomSize: PropTypes.oneOf([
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
         * Adds spacing to a single side. Left.
         */
        leftSize: PropTypes.oneOf([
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
         * Adds spacing inside the content.
         */
        insideSize: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
        /**
         * Adds spacing to the bottom of the content only.
         */
        outsideSize: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
        /**
         * Adds spacing between child elements.
         */
        childrenSize: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
        /**
         * _Note that this property is now deprecated._ Use one of the other available props.
         */
        size: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
        /**
         * _Note that this property is now deprecated._ Use one of the other available props.
         */
        type: PropTypes.oneOf(['inside', 'inside-horizontal', 'inside-vertical', 'outside', 'children']),
    };

    static defaultProps = {
        insideSize: 'none',
    };


    componentDidMount() {
        const {type, size} = this.props;

        if (type) {
            console.warn('<Spacing> type is deprecated, use the new spacing properties found in the documentation.');
        }

        if (size) {
            console.warn('<Spacing> size is deprecated, use the new spacing properties found in the documentation.');
        }

    }

    render() {
        const {
            children,
            insideHorizontalSize,
            insideVerticalSize,
            insideSize,
            outsideSize,
            childrenSize,
            topSize,
            rightSize,
            bottomSize,
            leftSize,
            size,
            type,
        } = this.props;

        const classList = classNames({
            [`cmds-spacing--inside-top-${topSize || insideVerticalSize || insideSize}`]: (topSize || insideVerticalSize || insideSize),
            [`cmds-spacing--inside-right-${rightSize || insideHorizontalSize || insideSize}`]: (topSize || insideHorizontalSize || insideSize),
            [`cmds-spacing--inside-bottom-${bottomSize || insideVerticalSize || insideSize}`]: (topSize || insideVerticalSize || insideSize),
            [`cmds-spacing--inside-left-${leftSize || insideHorizontalSize || insideSize}`]: (topSize || insideHorizontalSize || insideSize),
            [`cmds-spacing--outside-${outsideSize}`]: outsideSize,
            [`cmds-spacing--children-${childrenSize}`]: childrenSize,
            [`cmds-spacing--${type}-${size}`]: type && size,
        });

        return <div className={classList}>{children}</div>;
    }
}

export {Spacing};

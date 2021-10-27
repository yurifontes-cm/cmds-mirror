import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Spacing.scss';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

interface Props {
    bottom?: Sizes;
    top?: Sizes;
    left?: Sizes;
    right?: Sizes;
    horizontal?: Sizes;
    vertical?: Sizes;
    inside?: Sizes;
    below?: Sizes;
    between?: Sizes;
    children: React.ReactNode | React.ReactNode[];
    isDefaultSpacingInherited?: boolean;
}

class Spacing extends PureComponent<Props> {
    static propTypes = {
        /**
         * Contents of the Spacing area.
         */
        children: PropTypes.node.isRequired,
        /**
         * Adds spacing to a single side. Top.
         */
        top: PropTypes.oneOf([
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
        right: PropTypes.oneOf([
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
        bottom: PropTypes.oneOf([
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
        left: PropTypes.oneOf([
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
        horizontal: PropTypes.oneOf([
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
        vertical: PropTypes.oneOf([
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
        inside: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
        /**
         * Adds spacing to the bottom of the content only.
         */
        below: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
        /**
         * Adds spacing between child elements.
         */
        between: PropTypes.oneOf(['tiny', 'small', 'base', 'medium', 'large', 'x-large', 'xx-large', 'none']),
    };

    static defaultProps = {
        inside: 'none',
        isDefaultSpacingInherited: true,
    };

    render() {
        const {
            children,
            horizontal,
            vertical,
            inside,
            below,
            between,
            top,
            right,
            bottom,
            left,
            isDefaultSpacingInherited,
        } = this.props;

        const classList = classNames({
            'cmds-spacing': true,
            [`cmds-spacing--inside-top-${top || vertical || inside}`]: (top || vertical || inside),
            [`cmds-spacing--inside-right-${right || horizontal || inside}`]: (top || horizontal || inside),
            [`cmds-spacing--inside-bottom-${bottom || vertical || inside}`]: (top || vertical || inside),
            [`cmds-spacing--inside-left-${left || horizontal || inside}`]: (top || horizontal || inside),
            [`cmds-spacing--outside-${below}`]: below,
            [`cmds-spacing--children`]: between,
            [`cmds-spacing--children-${between}`]: between,
            'cmds-spacing--no-inheritance': !isDefaultSpacingInherited,
        });

        return (
            <div className={classList}>
                <div className="cmds-spacing__inner">{children}</div>
            </div>);
    }
}

export {Spacing};

import React from 'react';
import classNames from 'classnames';
import './Spacing.scss';

type Sizes = 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';

interface SpacingProps {
    /**
     * Adds spacing to a single side. Bottom.
     */
    bottom?: Sizes;
    /**
     * Adds spacing to a single side. Top.
     */
    top?: Sizes;
    /**
     * Adds spacing to a single side. Left.
     */
    left?: Sizes;
    /**
     * Adds spacing to a single side. Right.
     */
    right?: Sizes;
    /**
     * Adds spacing to the inside of the content on the left and right sides.
     */
    horizontal?: Sizes;
    /**
     * Adds spacing to the inside of the content on the top and bottom.
     */
    vertical?: Sizes;
    /**
     * Adds spacing inside the content.
     */
    inside?: Sizes;
    /**
     * Adds spacing to the bottom of the content only.
     */
    below?: Sizes;
    /**
     * Adds spacing between child elements.
     */
    between?: Sizes;
    /**
     * Contents of the Spacing area.
     */
    children: React.ReactNode | React.ReactNode[];
}

const Spacing = ({
    bottom,
    top,
    left,
    right,
    horizontal,
    vertical,
    inside = 'none',
    below,
    between,
    children,
}: SpacingProps) => {

    const classList = classNames({
        'cmds-spacing': true,
        [`cmds-spacing--inside-top-${top || vertical || inside}`]: (top || vertical || inside),
        [`cmds-spacing--inside-right-${right || horizontal || inside}`]: (top || horizontal || inside),
        [`cmds-spacing--inside-bottom-${bottom || vertical || inside}`]: (top || vertical || inside),
        [`cmds-spacing--inside-left-${left || horizontal || inside}`]: (top || horizontal || inside),
        [`cmds-spacing--outside-${below}`]: below,
        [`cmds-spacing--children`]: between,
        [`cmds-spacing--children-${between}`]: between,
    });

    return (
        <div className={classList}>
            <div className="cmds-spacing__inner">{children}</div>
        </div>);
}

export {Spacing};
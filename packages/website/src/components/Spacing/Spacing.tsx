import React from 'react';
import classNames from 'classnames';
import './Spacing.scss';

type Sizes = '8' | '16' | '24' | '36' | '48' | '64' | '96' | 'none';

interface SpacingProps {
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
}

const Spacing = ({
    children,
    horizontal,
    vertical,
    inside = 'none',
    below,
    between,
    top,
    right,
    bottom,
    left
}: SpacingProps) => {

    const classList = classNames({
        'cmds-docs-spacing': true,
        [`cmds-docs-spacing--inside-top-${top || vertical || inside}`]: (top || vertical || inside),
        [`cmds-docs-spacing--inside-right-${right || horizontal || inside}`]: (top || horizontal || inside),
        [`cmds-docs-spacing--inside-bottom-${bottom || vertical || inside}`]: (top || vertical || inside),
        [`cmds-docs-spacing--inside-left-${left || horizontal || inside}`]: (top || horizontal || inside),
        [`cmds-docs-spacing--outside-${below}`]: below,
        [`cmds-docs-spacing--children`]: between,
        [`cmds-docs-spacing--children-${between}`]: between,
    });

    return (
        <div className={classList}>
            <div className="cmds-docs-spacing__inner">{children}</div>
        </div>
    );
}

export {Spacing};

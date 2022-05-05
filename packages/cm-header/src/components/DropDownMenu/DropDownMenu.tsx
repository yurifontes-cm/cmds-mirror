import React from 'react';
import classNames from 'classnames';
import './DropDownMenu.scss';

interface DropDownMenuProps {
    children: React.ReactNode;
    className?: string;
    position?: string;
    id: string;
    offsetTop?: number;
    offsetLeft?: number;
    offsetRight?: number;
    arrowOffsetRight?: number;
}

const DropDownMenu = ({children, className, position, id, offsetTop, offsetLeft, offsetRight, arrowOffsetRight}: DropDownMenuProps) => {
    const marginTop = offsetTop ? {marginTop: `${offsetTop}px`} : {};

    const marginLeft = offsetLeft ? {marginLeft: `${offsetLeft}px`} : {};

    const marginRight = offsetRight ? {marginRight: `${offsetRight}px`} : {};

    const offsetStyles = {
        ...marginTop,
        ...marginLeft,
        ...marginRight,
    };

    const arrowStyle = arrowOffsetRight ? {right: `${arrowOffsetRight}px`} : {};

    return (
        <div
            className={classNames(
                {
                    'cmds-drop-down-menu': true,
                    [`cmds-drop-down-menu--position-${position}`]: true,
                    'qa-menu-target': true,
                },
                className
            )}>
            <div
                className={classNames(
                    {
                        'cmds-drop-down-menu__inner': true,
                    },
                    className
                )}
                style={offsetStyles}
                id={id}>
                {children}
                <span
                    className="cmds-drop-down-menu__tip"
                    style={arrowStyle}>
                    <svg
                        aria-hidden="true"
                        className="cmds-icon cmds-icon--size-16 cmds-drop-down-menu__arrow-icon"
                        focusable="false"
                        fill="currentColor"
                        viewBox="0 0 12 6">
                        <polygon points="6 0 12 6 0 6" />
                    </svg>
                    <span className="cmds-drop-down-menu__arrow-icon-overlap" />
                </span>
            </div>
        </div>
    );
};

export {DropDownMenu};

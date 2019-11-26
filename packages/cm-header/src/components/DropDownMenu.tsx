import React from 'react';
import classNames from 'classnames';
import './drop-down-menu.scss';

interface DropDownMenuProps {
    children: React.ReactNode;
    className?: string;
    position?: string;
    id: string;
    offsetTop?: number;
    offsetLeft?: number;
}

const DropDownMenu = ({children, className, position, id, offsetTop, offsetLeft}: DropDownMenuProps) => {
    const marginTop = offsetTop ? {marginTop: `${offsetTop}px`} : {};

    const marginLeft = offsetLeft ? {marginLeft: `${offsetLeft}px`} : {};

    const offsetStyles = {
        ...marginTop,
        ...marginLeft,
    };

    return (
        <div
            className={classNames(
                {
                    'cmds-header__drop-down-menu': true,
                    [`cmds-header__drop-down-menu--position-${position}`]: true,
                    'qa-menu-target': true,
                },
                className
            )}
        >
            <div
                className={classNames(
                    {
                        'cmds-header__drop-down-menu-inner': true,
                    },
                    className
                )}
                style={offsetStyles}
                id={id}
            >
                {children}
                <span className="cmds-header__drop-down-tip">
                    <svg
                        aria-hidden="true"
                        className="cmds-icon cmds-icon--size-16 cmds-header__drop-down-arrow-icon"
                        focusable="false"
                        fill="currentColor"
                        viewBox="0 0 12 6"
                    >
                        <polygon points="6 0 12 6 0 6" />
                    </svg>
                    <span className="cmds-header__drop-down-arrow-icon-overlap" />
                </span>
            </div>
        </div>
    );
};

export {DropDownMenu};

import React, {useContext} from 'react';
import classNames from 'classnames';
import {NavLink} from 'react-router-dom';
import {SubNavigationContext} from './SubNavigationContext';

import './SubNavigationItem.scss';

interface SubNavigationItemProps {
    /**
     * The link name
     */
    name: string;
    /**
     * The link path
     */
    to: string;
    /**
     * linkType external will create an `a` tag and internal will create a react-router `NavLink`
     */
    linkType: 'external' | 'internal';
    /**
     * Changes the appearance of the item
     */
    appearance: 'primary' | 'secondary';
    /**
     * A slot for statistcs about the link, it appears below the name in desktop mode and to the right in mobile mode`
     */
    statSlot?: React.ReactNode;
    /**
     * Optional qa class
     */
    qaClass?: string;
    /**
     * Children are rendered within a ul as a sub list, recommended to use li tags
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Disables the link
     */
    disabled?: boolean;
    /**
     * Only shows active if it is the exact link, same as NavLink `exact`
     */
    exact?: boolean;
    /**
     * Function that gets called on navigation of item
     */
    onNavigate?: () => void;
    /**
     * When true the responsive menu will close on navigate. True by default
     */
    autoClose?: boolean;
}

const SubNavigationItem = ({
    name,
    to,
    linkType,
    statSlot,
    qaClass,
    children,
    disabled,
    exact,
    appearance,
    onNavigate = () => {},
    autoClose = true,
}: SubNavigationItemProps) => {
    const {setMenuOpen} = useContext(SubNavigationContext);

    const componentClassNames = classNames({
        'cmds-sub-navigation-item': true,
        'cmds-sub-navigation-item--disabled': disabled,
        [`cmds-sub-navigation-item--${appearance}`]: appearance,
    });

    const linkClassNames = classNames({
        'cmds-sub-navigation-item__href': true,
        'envelope-font-graphik': true,
        [`qa-link-${qaClass}`]: qaClass !== undefined,
        'qa-link-external': linkType === 'external',
    });

    return (
        <li className={componentClassNames}>
            {linkType === 'external' ? (
                <a
                    className={linkClassNames}
                    href={to}
                    onClick={onNavigate}
                    onKeyUp={(event) => {
                        if (event.key === 'Enter') {
                            onNavigate();
                        }
                    }}>
                    {name}
                    {statSlot}
                </a>
            ) : null}
            {linkType === 'internal' ? (
                <NavLink
                    activeClassName="cmds-sub-navigation-item__href--active"
                    className={linkClassNames}
                    to={to}
                    exact={exact}
                    onClick={() => {
                        if (autoClose) {
                            setMenuOpen(false);
                        }
                        onNavigate();
                    }}
                    onKeyUp={(event) => {
                        if (event.key === 'Enter') {
                            if (autoClose) {
                                setMenuOpen(false);
                            }
                            onNavigate();
                        }
                    }}>
                    {name}
                    {statSlot}
                </NavLink>
            ) : null}
            {children !== undefined && children !== null ? (
                <ul className="cmds-sub-navigation-item__list">{children}</ul>
            ) : null}
        </li>
    );
};

export {SubNavigationItem};

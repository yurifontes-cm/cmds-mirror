import React, {useMemo, useContext} from 'react';
import {useLocation} from 'react-router-dom';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {ArrowDownIcon} from '@cmds/icon';
import {SubNavigationContext} from './SubNavigationContext';

import './SubNavigation.scss';

type SubNavigationLinkType = {
    /**
     * The link name
     */
    name: string;
    /**
     * The link path
     */
    to: string;
};

interface SubNavigationProps {
    children: React.ReactNode | React.ReactNode[];
    /**
     * Optional qa class
     */
    qaClass?: string;
    /**
     * Responsive boolean true turns on the reponsive version, recommended on responsive layout pages only
     * Needs to be surrounded by SubNavigation component
     */
    responsive?: boolean;
    /**
     * Array of all potential navigation links to identify menu button
     */
    links?: SubNavigationLinkType[];
}

/**
 * SubNavigation - sidebar navigation with react-router and external links.
 * If this is used the react-router-dom version needs to be kept in sync
 */
const SubNavigation = ({children, qaClass, responsive, links}: SubNavigationProps) => {
    const {isMenuOpen, setMenuOpen} = useContext(SubNavigationContext);

    const location = useLocation();

    const menuName = useMemo(() => {
        const getActiveItem = (navigationItems: SubNavigationLinkType[]): SubNavigationLinkType | null => {
            return navigationItems.reduce(
                (acc, item) => {
                    if (location.pathname.toLowerCase().includes(item.to.toLowerCase())) {
                        return acc !== null && acc.to.length > item.to.length ? acc : item;
                    }

                    return acc;
                },
                null as SubNavigationLinkType | null
            );
        };

        const activeItem = getActiveItem(links ?? []);

        return activeItem === null ? 'Menu' : activeItem.name;
    }, [location, links]);

    const componentClassNames = classNames({
        'cmds-sub-navigation': true,
        'cmds-sub-navigation--is-open': isMenuOpen,
        [`qa-${qaClass}`]: qaClass !== undefined,
        'cmds-sub-navigation--responsive': responsive,
    });

    return (
        <div className={componentClassNames}>
            <div className="cmds-sub-navigation__menu">
                <Button
                    iconSlotRight={
                        <div className="cmds-sub-navigation__menu-icon-orientation">
                            <ArrowDownIcon size="tiny" />
                        </div>
                    }
                    id="cmds-sub-navigation-menu-trigger"
                    size="full"
                    appearance="secondary"
                    onClick={() => {
                        setMenuOpen(!isMenuOpen);
                    }}>
                    {menuName}
                </Button>
            </div>
            <ul className="cmds-sub-navigation__subnavigation-list">{children}</ul>
        </div>
    );
};

export {SubNavigation};

import React, {useState} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {ArrowDownIcon} from '@cmds/icon';

import './SubNavigation.scss';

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
}

/**
 * SubNavigation - sidebar navigation with react-router and external links.
 * If this is used the react-router-dom version needs to be kept in sync
 */
const SubNavigation = ({children, qaClass, responsive}: SubNavigationProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const componentClassNames = classNames({
        'cmds-sub-navigation': true,
        'cmds-sub-navigation--is-open': isOpen,
        'envelope-font-graphik': true,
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
                        setIsOpen(!isOpen);
                    }}>
                    Menu
                </Button>
            </div>
            <ul className="cmds-sub-navigation__subnavigation-list">{children}</ul>
        </div>
    );
};

export {SubNavigation};

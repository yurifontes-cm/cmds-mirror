import React, {useState} from 'react';
import classNames from 'classnames';
import {CloseDropdownIcon, OpenDropdownIcon} from '@cmds/icon';

import './SubNavigationGroup.scss';

interface SubNavigationGroupProps {
    /**
     * Name of the group
     */
    name: React.ReactNode | React.ReactNode[];
    /**
     * Items in the group. Should be SubNavigationItem.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Group type changes appearance and behaviour of the group
     */
    groupType: 'base' | 'accordion';
    /**
     * Optional qa class
     */
    qaClass?: string;
}

const SubNavigationGroup = ({name, children, groupType, qaClass}: SubNavigationGroupProps) => {
    const [isOpen, setIsOpen] = useState(true);

    const classnames = classNames({
        'cmds-sub-navigation-group': true,
        [`cmds-sub-navigation-group--${groupType}`]: true,
        'cmds-sub-navigation-group--is-open': groupType === 'accordion' && isOpen,
        'envelope-font-graphik': true,
        [`qa-link-${qaClass}`]: qaClass !== undefined,
    });

    return (
        <li className={classnames}>
            {groupType === 'accordion' ? (
                <button
                    className="cmds-sub-navigation-group__title cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                    onClick={() => {
                        setIsOpen(!isOpen);
                    }}>
                    <h3 className="cmds-sub-navigation-group__name">{name}</h3>
                    <React.Fragment>
                        {!isOpen ? <OpenDropdownIcon size="small" /> : null}
                        {isOpen ? <CloseDropdownIcon size="small" /> : null}
                    </React.Fragment>
                </button>
            ) : (
                <h3 className="cmds-sub-navigation-group__title cmds-sub-navigation-group__name">{name}</h3>
            )}
            <ul className="cmds-sub-navigation-group__list">{children}</ul>
        </li>
    );
};

export {SubNavigationGroup};

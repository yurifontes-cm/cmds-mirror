import React from 'react';
import {ElementFilter} from '@cmds/element-filter';
import {SecondaryNavigationItem} from './SecondaryNavigationItem';
import {Icon} from '@cmds/icon';

const secondaryLinks = [
    {
        link: '/account/',
        name: 'Account settings',
        qaHook: 'manage-account',
    },
    {
        link: '/account/billing/',
        name: 'Billing',
    },
    {
        accountType: 'direct',
        divider: true,
        link: '/team/',
        name: 'Manage team',
        qaHook: 'manage-team',
    },
    {
        accountType: 'agency',
        divider: true,
        link: '/admin/customize/',
        name: 'Customize',
        qaHook: 'Customize',
    },
    {
        accountType: 'direct',
        link: '/integrations/',
        name: 'App store',
    },
    {
        accountType: 'direct',
        divider: true,
        link: '/templates/',
        name: 'My templates',
        qaHook: 'templates',
    },
    {
        accountType: 'agency',
        divider: true,
        name: 'Manage clients',
        qaHook: 'clients',
    },
    {
        link: '/help-doc/campus-home',
        name: 'Help',
    },
    {
        link: '/logout.aspx',
        name: 'Log out',
        qaHook: 'logout',
    },
];

const SecondaryMenu = ({accountType}) => {
    return (
        <div className="c-drop-down-menu c-drop-down-menu--right js-menu-button-target is-visible"
            id="menu-button-target-2"
        >
            <ElementFilter Tag="ul"
                filterProp="enabled"
            >
                {secondaryLinks.map(({accountType: itemAccountType, link, divider, name, qaHook}, i) => (
                    <SecondaryNavigationItem
                        divider={divider}
                        enabled={itemAccountType ? itemAccountType === accountType : undefined}
                        key={i}
                        link={link}
                        name={name}
                        qaHook={qaHook}
                    />
                ))}
            </ElementFilter>

            <span className="c-drop-down-menu__arrow">
                <Icon
                    className="c-drop-down-menu__arrow-svg"
                    viewBox="0 0 12 6"
                >
                    <polygon points="6 0 12 6 0 6" />
                </Icon>
                <span className="c-drop-down-menu__arrow-svg-overlap" />
            </span>
        </div>
    );
};

export {SecondaryMenu};

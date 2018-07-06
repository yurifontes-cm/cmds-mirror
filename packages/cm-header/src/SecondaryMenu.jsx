import React from 'react';
import {ReactElementFilter} from '@cm-utils/react-element-filter';
import {SecondaryNavigationItem} from './SecondaryNavigationItem';
import {Icon} from '@cmds/icon';

const secondaryLinks = [
    {
        link: '/account/',
        id: 'account',
        name: 'Account settings',
        qaHook: 'manage-account',
    },
    {
        link: '/account/billing/',
        name: 'Billing',
        id: 'billing',
    },
    {
        accountType: 'Direct',
        divider: true,
        id: 'team',
        link: '/team/',
        name: 'Manage team',
        qaHook: 'manage-team',
    },
    {
        accountType: 'Agency',
        divider: true,
        id: 'customize',
        link: '/admin/customize/',
        name: 'Customize',
        qaHook: 'Customize',
    },
    {
        accountType: 'Direct',
        link: '/integrations/',
        name: 'App store',
        id: 'integrations',
    },
    {
        accountType: 'Direct',
        divider: true,
        link: '/templates/',
        id: 'templates',
        name: 'My templates',
        qaHook: 'templates',
    },
    {
        accountType: 'Agency',
        divider: true,
        id: 'admin',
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

const SecondaryMenu = ({accountType, active}) => {
    return (
        <div className="c-drop-down-menu c-drop-down-menu--right js-menu-button-target is-visible"
            id="menu-button-target-2"
        >
            <ReactElementFilter Tag="ul"
                filterProp="enabled"
            >
                {secondaryLinks.map(({accountType: itemAccountType, id, link, divider, name, qaHook}, i) => (
                    <SecondaryNavigationItem
                        active={id === active}
                        divider={divider}
                        enabled={itemAccountType ? itemAccountType === accountType : undefined}
                        key={i}
                        link={link}
                        name={name}
                        qaHook={qaHook}
                    />
                ))}
            </ReactElementFilter>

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

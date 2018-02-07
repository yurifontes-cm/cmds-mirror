import React from 'react';
import {ElementFilter} from '@cmds/element-filter';
import {Logo} from './Logo';
import {NavigationItem} from './NavigationItem';
import {ACCOUNT_TYPES} from './CmHeader.constants';

const createNavigationLinks = clientId => [
    {
        active: true,
        link: '/',
        name: 'Overview',
        permissionId: 'overview',
    },
    {
        link: '/campaigns/',
        name: 'Campaigns',
        permissionId: 'campaigns',
    },
    {
        link: '/automation/',
        name: 'Automation',
        permissionId: 'automation',
    },
    {
        link: `/triggered/campaigns/${clientId}`,
        name: 'Transactional',
        permissionId: 'transactional',
    },
    {
        link: '/subscribers/',
        name: 'Lists & subscribers',
        permissionId: 'subscribers',
        qaHook: 'lists-and-subscribers',
    },
    {
        link: `/insights/${clientId}/`,
        name: 'Insights',
        permissionId: 'insights',
    },
    {
        link: '/integrations/',
        name: 'App store',
        permissionId: 'integrations',
        qaHook: 'integrations',
    },
];

const Navigation = ({
    accountType,
    clientId,
    permissions,
}) => {
    return (
        <nav aria-label="Main navigation"
            className="l-grid__item"
        >
            <ElementFilter Tag="ul"
                className="c-nav-main"
                filterProp="enabled"
                id="main-nav"
            >
                {accountType === ACCOUNT_TYPES.direct && (
                    <li>
                        <Logo />
                    </li>
                )}
                {createNavigationLinks(clientId).map(({active, name, link, permissionId, qaHook}) => (
                    <NavigationItem
                        active={active}
                        enabled={permissions[permissionId]}
                        key={permissionId}
                        link={link}
                        name={name}
                        qaHook={qaHook}
                    />
                ))}
            </ElementFilter>
        </nav>
    );
};

export {Navigation};

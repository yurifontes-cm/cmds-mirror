import React from 'react';
import {ReactElementFilter} from '@cm-utils/react-element-filter';
import {Logo} from './Logo';
import {NavigationItem} from './NavigationItem';
import {ACCOUNT_TYPES} from './CmHeader.constants';

const createNavigationLinks = clientId => [
    {
        id: 'overview',
        link: '/',
        name: 'Overview',
    },
    {
        id: 'campaigns',
        link: '/campaigns/',
        name: 'Campaigns',
    },
    {
        id: 'automation',
        link: '/automation/',
        name: 'Automation',
    },
    {
        id: 'transactional',
        link: `/triggered/campaigns/${clientId}`,
        name: 'Transactional',
    },
    {
        id: 'subscribers',
        link: '/subscribers/',
        name: 'Lists & subscribers',
    },
    {
        id: 'insights',
        link: `/insights/${clientId}/`,
        name: 'Insights',
    },
    {
        id: 'integrations',
        link: '/integrations/',
        name: 'App store',
    },
];

const Navigation = ({
    accountType,
    clientId,
    permissions,
    active,
}) => {
    return (
        <nav aria-label="Main navigation"
            className="l-grid__item"
        >
            <ReactElementFilter Tag="ul"
                className="c-nav-main"
                filterProp="enabled"
                id="main-nav"
            >
                {accountType === ACCOUNT_TYPES.direct && (
                    <li>
                        <Logo />
                    </li>
                )}
                {createNavigationLinks(clientId).map(({name, link, id}) => (
                    <NavigationItem
                        active={active === id}
                        enabled={permissions[id]}
                        indicator={id === 'overview' && permissions.setupguide}
                        key={id}
                        link={link}
                        name={name}
                        qaHook={id}
                    />
                ))}
            </ReactElementFilter>
        </nav>
    );
};

export {Navigation};

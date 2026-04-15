/**
 * Links for Site Navigation
 */

import React from 'react';
import {CogIcon} from '@cmds/icon';
import {Permissions, EmittedEvents} from './CmHeader.types';

export const createSiteNavigationLinks = (clientId: string, permissions: Permissions) => [
    {
        id: 'overview',
        link: `/overview/${clientId}`,
        name: 'Overview',
    },
    {
        id: 'campaigns',
        link: `/campaigns/${clientId}`,
        name: 'Campaigns',
    },
    {
        id: 'automation',
        link: `/automation/${clientId}`,
        name: 'Automation',
    },
    {
        id: 'transactional',
        link: `/triggered/campaigns/${clientId}`,
        name: 'Transactional',
    },
    {
        id: 'subscribers',
        link: `/audience/${clientId}`,
        name: 'Lists & subscribers',
        qaOverride: 'lists-and-subscriber',
    },
    {
        id: 'signupforms',
        link: `/signup-forms/${clientId}`,
        name: 'Signup forms',
        qaOverride: 'signup-forms',
    },
    {
        id: 'insights',
        link: `/insights/${clientId}/`,
        name: 'Insights',
    },
    {
        id: 'integrations',
        link: '/integrations/',
        name: 'Integrations',
        showOverride: permissions.integrations && !permissions.integrationsinmembernav,
    },
    {
        id: 'commerce',
        link: `/cmcommerce/login/${clientId}`,
        name: 'Commerce',
    },
    {
        id: 'marketingmonitor',
        link: `/marketingmonitor/${clientId}`,
        name: 'Marketing monitor',
    },
    {
        id: 'websitebuilder',
        link: `/websites/${clientId}`,
        name: 'Websites',
    },
];

/**
 * Links for the member navigation
 */
export interface MemberNavigationLink {
    accountType?: 'Direct' | 'Agency';
    divider?: boolean;
    link: string;
    id: string;
    name: string;
    permissions: string[];
    exclusions: string[];
    qaHook: string;
    isFeatureFlagged?: boolean;
    onClick?: () => void;
}

export const memberNavigationLinks = (
    clientId: string,
    permissions: Permissions,
    onEmittedEvent: (eventName: EmittedEvents) => void
): MemberNavigationLink[] => [
    {
        link: '/settings/',
        id: 'account',
        name: 'Account settings',
        permissions: [],
        exclusions: ['admin'],
        qaHook: 'manage-account',
    },
    {
        link: '/account/',
        id: 'account',
        name: 'Account settings',
        permissions: ['admin'],
        exclusions: [],
        qaHook: 'manage-account',
    },
    {
        link: `/account/billing/`,
        name: 'Billing',
        permissions: ['admin'],
        id: 'billing',
        qaHook: 'Billing',
        exclusions: [],
    },
    {
        link: `/billing/?clientID=${clientId}`,
        name: 'Billing',
        permissions: ['clientbilling'],
        id: 'client-billing',
        qaHook: 'Billing',
        exclusions: ['admin'],
    },
    {
        accountType: 'Direct',
        divider: true,
        id: 'team',
        permissions: ['admin'],
        link: '/team/',
        name: 'Manage team',
        qaHook: 'manage-team',
        exclusions: [],
    },
    {
        accountType: 'Agency',
        divider: Boolean(permissions?.integrationsinmembernav) ? false : true,
        permissions: ['admin'],
        id: 'customize',
        link: '/admin/customize/',
        name: 'Customize',
        qaHook: 'Customize',
        exclusions: [],
    },
    {
        accountType: 'Agency',
        divider: true,
        isFeatureFlagged: true,
        permissions: ['integrations', 'integrationsinmembernav'],
        link: '/integrations/',
        name: 'Integrations',
        id: 'integrations',
        qaHook: 'integrationstore',
        exclusions: [],
    },
    {
        accountType: 'Direct',
        link: '/integrations/',
        permissions: ['integrations'],
        name: 'Integrations',
        id: 'integrations',
        qaHook: 'integrationstore',
        exclusions: [],
    },
    {
        accountType: 'Direct',
        divider: true,
        link: '/templates/',
        permissions: ['templates'],
        id: 'templates',
        name: 'My templates',
        qaHook: 'templates',
        exclusions: [],
    },
    {
        accountType: 'Agency',
        isFeatureFlagged: true,
        permissions: ['admin', 'agencyoverview'],
        id: 'agency-overview',
        link: '/admin/overview/',
        name: 'Overview',
        qaHook: 'agency-overview',
        exclusions: [],
    },
    {
        accountType: 'Agency',
        divider: true,
        permissions: ['admin'],
        id: 'admin',
        link: permissions?.agencyoverview ? '/admin/manage-clients/' : '/admin/clients/',
        name: 'Manage clients',
        qaHook: 'clients',
        exclusions: [],
    },
    {
        isFeatureFlagged: true,
        link: '/',
        name: 'Search',
        permissions: ['search'],
        qaHook: 'search',
        id: 'search',
        exclusions: [],
        onClick: () => {
            onEmittedEvent(EmittedEvents.MemberMenuSearchClicked);
            const quickMenu = document.querySelector('.js-quick-menu-dialog') as HTMLDialogElement;

            if (quickMenu) {
                quickMenu.showModal();
            }
        },
    },
    {
        link: '/help-doc/campus-home',
        name: 'Help',
        permissions: [],
        qaHook: 'help',
        id: 'help',
        exclusions: [],
    },
    {
        link: '/logout.aspx',
        name: 'Log out',
        id: 'logout',
        qaHook: 'logout',
        permissions: [],
        exclusions: [],
    },
];

/**
 * Links for the Admin panel in agency mode
 */
interface AgencyAdminLink {
    link: string;
    id: string;
    permissions: string[];
    name: string;
    qaHook: string;
}

// passing clientId to make it possible for clientId in route
export const createAgencyAdminLinks = (
    accountId: string,
    clientId: string,
    permissions: Permissions
): AgencyAdminLink[] => {
    return [
        {
            link: `/gettingstarted/account/${accountId}/${clientId}`,
            id: 'getstarted',
            name: 'Get started',
            permissions: ['setupguide'],
            qaHook: 'getstarted',
        },
        {
            link: '/admin/overview/',
            id: 'agency-overview',
            permissions: ['admin', 'agencyoverview'],
            name: 'Overview',
            qaHook: 'agency-overview',
        },
        {
            link: permissions?.agencyoverview ? '/admin/manage-clients/' : '/admin/clients/',
            id: 'admin',
            permissions: ['admin'],
            name: 'Clients',
            qaHook: 'clients',
        },
        {
            link: '/admin/billing/',
            id: 'billing',
            permissions: ['admin'],
            name: 'Billing',
            qaHook: 'Billing',
        },
        {
            link: '/admin/customize/',
            id: 'customize',
            permissions: ['admin'],
            name: 'Customize',
            qaHook: 'customize',
        },
        {
            link: '/admin/account/',
            id: 'account',
            permissions: ['admin'],
            name: 'Account settings',
            qaHook: 'settings',
        },
    ];
};

export interface AgencySecondaryLink {
    link: string;
    name: string;
    permissions: string[];
    chromeOptions: string[];
    qaHook: string;
    id: string;
    divider?: boolean;
    icon?: React.ReactNode;
}

export const createAgencySiteNavigationSecondaryLinks = (clientId: string): AgencySecondaryLink[] => [
    {
        link: '/templates/',
        name: 'My templates',
        id: 'templates',
        permissions: ['templates'],
        chromeOptions: ['all'],
        qaHook: 'templates',
    },
    {
        link: `/admin/client/settings/${clientId}`,
        name: 'Client settings',
        id: 'client-settings',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'client-settings',
    },
];

export const createRefreshAgencySiteSmallScreenNavigationSecondaryLinks = (clientId: string): AgencySecondaryLink[] => [
    {
        link: `/admin/settings/${clientId}/clientdetails`,
        name: 'Settings',
        id: 'client-details',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'client-settings',
        icon: <CogIcon size="16" color="#fff" />,
    },
];

export const createRefreshedAgencySiteNavigationSecondaryLinks = (
    clientId: string,
    permissions: Permissions
): AgencySecondaryLink[] => [
    {
        link: `/admin/settings/${clientId}/clientdetails`,
        name: 'Client details',
        id: 'client-details',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'client-details',
    },
    {
        link: `/admin/settings/${clientId}/people`,
        name: 'People',
        id: 'people',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'people',
    },
    {
        link: `/admin/settings/${clientId}/emailsetup`,
        name: 'Email setup',
        id: 'emailsetup',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'emailsetup',
    },
    {
        link: `/admin/settings/${clientId}/smssetup`,
        name: 'SMS setup',
        id: 'smssetup',
        permissions: ['admin', 'smssettingspage'],
        chromeOptions: ['all'],
        qaHook: 'smssetup',
    },
    {
        link: `/admin/settings/${clientId}/analytics`,
        name: `Analytics`,
        id: 'analytics',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'analytics',
    },
    {
        link: `/admin/settings/${clientId}/apiandintegrations`,
        name: `API & integrations`,
        id: 'api-integrations',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'api-integrations',
        divider: !permissions.managefeatures,
    },
    {
        link: `/admin/settings/${clientId}/managefeatures`,
        name: `Manage features`,
        id: 'managefeatures',
        permissions: ['admin', 'managefeatures'],
        chromeOptions: ['all'],
        qaHook: 'managefeatures',
        divider: true,
    },
    {
        link: '/templates/',
        name: 'Templates',
        id: 'templates',
        permissions: ['templates'],
        chromeOptions: ['all'],
        qaHook: 'templates',
    },
];

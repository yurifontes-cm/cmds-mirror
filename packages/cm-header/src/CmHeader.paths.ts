/**
 * Links for Site Navigation
 */

export const createSiteNavigationLinks = () => [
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
        link: '/triggered/campaigns/',
        name: 'Transactional',
    },
    {
        id: 'subscribers',
        link: '/subscribers/',
        name: 'Lists & subscribers',
    },
    {
        id: 'insights',
        link: '/insights/',
        name: 'Insights',
    },
    {
        id: 'integrations',
        link: '/integrations/',
        name: 'App store',
    },
];

/**
 * Links for the member navigation
 */
interface MemberNavigationLink {
    accountType?: 'Direct' | 'Agency';
    divider?: boolean;
    link: string;
    id: string;
    name: string;
    permissions: string[];
    exclusions: string[];
    qaHook: string;
}

export const memberNavigationLinks: MemberNavigationLink[] = [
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
        link: '/account/billing/',
        name: 'Billing',
        permissions: ['admin'],
        id: 'billing',
        qaHook: 'Billing',
        exclusions: [],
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
        divider: true,
        permissions: ['admin'],
        id: 'customize',
        link: '/admin/customize/',
        name: 'Customize',
        qaHook: 'Customize',
        exclusions: [],
    },
    {
        accountType: 'Direct',
        link: '/integrations/',
        permissions: ['integrations'],
        name: 'App store',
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
        divider: true,
        permissions: ['admin'],
        id: 'admin',
        link: '/admin/clients/',
        name: 'Manage clients',
        qaHook: 'clients',
        exclusions: [],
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
export const createAgencyAdminLinks = (accountId: string, clientId: string): AgencyAdminLink[] => {
    return [
        {
            link: `/gettingstarted/account/${accountId}/${clientId}`,
            id: 'getstarted',
            name: 'Get started',
            permissions: ['setupguide'],
            qaHook: 'getstarted',
        },
        {
            link: '/admin/clients/',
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

interface AgencySecondaryLink {
    link: string;
    name: string;
    permissions: string[];
    chromeOptions: string[];
    qaHook: string;
}

export const createAgencySiteNavigationSecondaryLinks = (clientId: string): AgencySecondaryLink[] => [
    {
        link: '/templates/',
        name: 'My templates',
        permissions: ['templates'],
        chromeOptions: ['all'],
        qaHook: 'templates',
    },
    {
        link: `/admin/client/settings/${clientId}`,
        name: 'Client settings',
        permissions: ['admin'],
        chromeOptions: ['all'],
        qaHook: 'client-settings',
    },
];

export const GENERAL_LINKS = {
    ADMIN: '/admin/clients/',
    BILLING_PLAN: '/account/billing/plan?s=',
    HELP: '/help-doc/campus-home',
};

export const LINKS_SKIP = {
    SKIP_MAIN_CONTENT: '#main',
    SKIP_PRIMARY_NAVIGATION: '#primary-navigation',
    SKIP_SECONDARY_NAVIGATION: '#secondary-navigation-section',
};

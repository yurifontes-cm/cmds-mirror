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
export const memberNavigationLinks = [
    {
        link: '/account/',
        id: 'account',
        name: 'Account settings',
        qaHook: 'manage-account',
    },
    {
        link: '/account/billing/',
        name: 'Billing',
        requiresAdmin: true,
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
        requiresAdmin: true,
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
        requiresAdmin: true,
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

/**
 * Links for the Admin panel in agency mode
 */

export const agencyAdminLinks = [
    {
        link: '/admin/',
        id: 'admin',
        name: 'Clients',
        qaHook: 'clients',
    },
    {
        link: '/admin/billing/',
        id: 'billing',
        name: 'Billing',
        qaHook: 'billing',
    },
    {
        link: '/admin/customize/',
        id: 'customize',
        name: 'Customize',
        qaHook: 'customize',
    },
    {
        link: '/admin/account/',
        id: 'account',
        name: 'Account settings',
        qaHook: 'settings',
    },
];

export const createAgencySiteNavigationSecondaryLinks = (clientId: string) => [
    {
        link: '/templates/',
        name: 'My templates',
        qaHook: 'templates',
    },
    {
        link: `/admin/client/settings/${clientId}`,
        name: 'Client settings',
        qaHook: 'client-settings',
    },
];

export const GENERAL_LINKS = {
    ADMIN: '/admin/',
    BILLING_PLAN: '/account/billing/plan?s=',
    HELP: '/help-doc/campus-home',
};

export const LINKS_SKIP = {
    SKIP_MAIN_CONTENT: '#main',
    SKIP_PRIMARY_NAVIGATION: '#primary-navigation',
    SKIP_SECONDARY_NAVIGATION: '#secondary-navigation-section',
};

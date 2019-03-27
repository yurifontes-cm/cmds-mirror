export const ACCOUNT_TYPES = {
    agency: 'Agency',
    direct: 'Direct',
    multiteam: 'MultiTeam',
};

export const CHROME_OPTIONS_TYPES: { [key: string]: 'None' | 'Tabs' | 'All'} = {
    none: 'None',
    tabs: 'Tabs',
    all: 'All',
};

export const NAVIGATION_PAGE = {
    overview: 'overview',
    campaigns: 'campaigns',
    automation: 'automation',
    transactional: 'transactional',
    insights: 'insights',
    integrations: 'integrations',
};

export const HEADER_THEME = {
    purple: 'purple',
    blue: 'blue',
};

export const CLIENT_FILTER_THRESHOLD = 10;

export const I18N = {
    // eslint-disable-next-line max-len
    MENU_ASSISTANCE_TEXT:
        'Open the sub menu with the enter key and close it with the escape key; use the up and down arrow keys to navigate.',
    SKIP_MAIN_CONTENT: 'Skip to main content',
    SKIP_PRIMARY_NAVIGATION: 'Skip to primary navigation',
    SKIP_SECONDARY_NAVIGATION: 'Skip to section navigation',
    HELP: 'Help',
    UPGRADE: 'Upgrade',
};

export const AGENCY_ADMIN_PAGES = ['billing', 'customize', 'account', 'admin'];

export const CDN_LOCATION = 'https://img.createsend1.com';

export const GRAVATAR_BASE_URL = 'https://secure.gravatar.com/avatar';

export const GRAVATAR_FALLBACK_URL = 'https%3A%2F%2Fimg.createsend.com%2Fimg%2F_new-setup%2Favatars%2Favatar-30x30-2x.png&s=60';

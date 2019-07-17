export type AccountType = string | 'Agency' | 'Direct' | 'MultiTeam';

export type ActivePage = 'getstarted' | 'account' | 'team' | 'billing' | 'overview' | 'campaigns' | 'automation' | 'transactional' | 'insights' | 'integrations';

export type Theme = 'purple' | 'blue';

export type ChromeOptions = 'none' | 'tabs' | 'all' | string;

export type Client = {
    id: string;
    name: string;
};

export type Permissions = {
    automation: boolean;
    campaigns: boolean;
    insights: boolean;
    integrations: boolean;
    overview: boolean;
    subscribers: boolean;
    setupguide: boolean;
    transactional: boolean;
    chromeOptions: ChromeOptions;
    templates: boolean;
    admin: boolean;
    [key: string]: string | boolean | ChromeOptions;
};

export interface CmHeaderProps {
    accountType: AccountType;
    accountId: string;
    active: ActivePage;
    backgroundColor: string;
    billingPlanSelected: boolean;
    billingPlanSource: string;
    clientId: string;
    clientName: string;
    email: string;
    clients: Client[];
    logoUrl: string;
    name: string;
    permissions: Permissions;
    siteName: string;
    theme: 'purple' | 'blue';
    hasErrors?: boolean;
}

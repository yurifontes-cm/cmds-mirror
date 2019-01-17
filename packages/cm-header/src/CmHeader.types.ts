export type AccountType = string | 'Agency' | 'Direct';

export type ActivePage = 'overview' | 'campaigns' | 'automation' | 'transactional' | 'insights' | 'integrations';

export type Theme = 'purple' | 'blue';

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
    chromeOptions: 'None' | 'Tabs' | 'All';
    [key: string]: string | boolean;
};

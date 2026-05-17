import type {ActivePage} from './ActivePageType';

export type {ActivePage};

export type AccountType = string | 'Agency' | 'Direct' | 'MultiTeam';

export type ChromeOptions = 'none' | 'tabs' | 'all' | string;

export type Client = {
    id: string;
    name: string;
};

export enum EmittedEvents {
    SearchButtonClicked = 'SearchButtonClicked',
    MemberMenuSearchClicked = 'MemberMenuSearchClicked',
    NotificationButtonClicked = 'NotificationButtonClicked',
}

export type Notification = {
    title: string;
    message: string;
    notificationType: number;
    timestamp: string;
    timestampUtc: string;
    read: boolean;
    seen: boolean;
    linkText: string;
    [key: string]: string | number | boolean;
};

export type Permissions = {
    automation: boolean;
    campaigns: boolean;
    insights: boolean;
    integrations: boolean;
    notificationCenter: boolean;
    overview: boolean;
    subscribers: boolean;
    setupguide: boolean;
    transactional: boolean;
    commerce: boolean;
    isCommerceInNewTab: boolean;
    chromeOptions: ChromeOptions;
    templates: boolean;
    admin: boolean;
    agencyoverview: boolean;
    clientsettingsrefresh: boolean;
    smssettingspage: boolean;
    managefeatures: boolean;
    search: boolean;
    marketingmonitor: boolean;
    websitebuilder: boolean;
    integrationsinmembernav: boolean;
    signupforms: boolean;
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
    notifications: Notification[];
    permissions: Permissions;
    siteName: string;
    hasErrors?: boolean;
}

export interface NotificationInboxActions {
    actionOnNotification: (action: NotificationInboxAction, notificationType?: number) => void;
}

export enum NotificationInboxAction {
    ACTION = 'Action',
    READ = 'Read',
    SEEN = 'Seen',
}

export interface NotificationMessageBody {
    [action: string]: boolean | number | undefined;
    inAppNotificationType?: number;
}

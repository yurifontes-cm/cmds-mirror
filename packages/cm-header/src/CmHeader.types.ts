import {ActivePage} from './ActivePageType';

export {ActivePage};

export type AccountType = string | 'Agency' | 'Direct' | 'MultiTeam';

export type ChromeOptions = 'none' | 'tabs' | 'all' | string;

export type Client = {
    id: string;
    name: string;
};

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
    clientsettingsrefresh: boolean;
    smssettingspage: boolean;
    managefeatures: boolean;
    [key: string]: string | boolean | ChromeOptions;
    UseInsightsMonolith: boolean;
    appSwitcher: boolean;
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

import React, {Component} from 'react';
import {AgencyHeader} from './components/AgencyHeader';
import {DirectHeader} from './components/DirectHeader';
import './CmHeader.scss';
import {I18N, CHROME_OPTIONS_TYPES, ACCOUNT_TYPES, NAVIGATION_PAGE} from './CmHeader.constants';
import {LINKS_SKIP} from './CmHeader.paths';
import {NotificationInboxActions} from './CmHeader.types';
import {ActiveLayerContextProvider} from './ActiveLayerContext';

import 'es7-object-polyfill';

export type AccountType = string | 'Agency' | 'Direct' | 'MultiTeam';

export type ActivePage =
    | 'getstarted'
    | 'account'
    | 'team'
    | 'billing'
    | 'overview'
    | 'campaigns'
    | 'automation'
    | 'subscribers'
    | 'transactional'
    | 'insights'
    | 'integrations';

export type Theme = 'purple' | 'blue';

export type ChromeOptions = 'none' | 'tabs' | 'all' | string;

export type Client = {
    id: string;
    name: string;
};

export type Notification = {
    title: string;
    message: string;
    timestamp: string;
    timestampUtc: string;
    notificationType: number;
    read: boolean;
    seen: boolean;
    linkText: string;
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
    chromeOptions: ChromeOptions;
    templates: boolean;
    admin: boolean;
    [key: string]: string | boolean | ChromeOptions;
};

export interface CmHeaderProps {
    accountType: AccountType;
    accountId: string;
    actions: NotificationInboxActions;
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
    theme: 'purple' | 'blue';
    hasErrors?: boolean;
}

const lowerCasePermissions = (permissions: Permissions) => {
    return Object.keys(permissions).reduce((acc, permissionKey: string) => {
        return {
            ...acc,
            [permissionKey.toLowerCase()]: permissions[permissionKey],
        };
    }, {});
};

const CmHeader = ({
    accountType = ACCOUNT_TYPES.direct,
    accountId,
    actions,
    active = 'overview',
    clientId,
    billingPlanSource,
    backgroundColor,
    billingPlanSelected = true,
    clients = [],
    email = 'blackhole@myemail.com',
    name = '',
    clientName,
    logoUrl,
    notifications = [],
    permissions = {
        admin: false,
        automation: true,
        campaigns: true,
        insights: true,
        integrations: true,
        overview: true,
        subscribers: true,
        templates: true,
        transactional: true,
        setupguide: false,
        chromeOptions: CHROME_OPTIONS_TYPES.all,
        notificationCenter: false,
    },
    siteName = 'Site',
    theme = 'purple',
    hasErrors,
}: CmHeaderProps) => {
    const backgroundHexColor = backgroundColor || '#19a9e5';

    const {chromeOptions, admin} = permissions;

    const isAdmin = admin;

    const normalizedPermissions = lowerCasePermissions(permissions) as Permissions;

    const lowerCaseChromeOptions = chromeOptions ? chromeOptions.toLowerCase() : chromeOptions;

    const headerProps = {
        accountId,
        accountType,
        actions,
        active,
        backgroundColor: backgroundHexColor,
        billingPlanSelected,
        clients,
        email,
        name,
        notifications,
        permissions: {
            ...normalizedPermissions,
            chromeOptions: lowerCaseChromeOptions,
            isAdmin,
            nonadmin: !admin,
        },
        siteName,
        theme,
        clientId,
        clientName,
        logoUrl,
        billingPlanSource,
        hasErrors,
    };

    return (
        <ActiveLayerContextProvider>
        <div className="cmds-site-header">
            {lowerCaseChromeOptions !== CHROME_OPTIONS_TYPES.none && (
                <div>
                    <ul className="h-hide-visually" id="skip-links" tabIndex={-1}>
                        <li>
                            <a href={LINKS_SKIP.SKIP_PRIMARY_NAVIGATION}>{I18N.SKIP_PRIMARY_NAVIGATION}</a>
                        </li>
                        <li>
                            <a href={LINKS_SKIP.SKIP_SECONDARY_NAVIGATION}>{I18N.SKIP_SECONDARY_NAVIGATION}</a>
                        </li>
                        <li>
                            <a href={LINKS_SKIP.SKIP_MAIN_CONTENT}>{I18N.SKIP_MAIN_CONTENT}</a>
                        </li>
                    </ul>

                    {accountType === ACCOUNT_TYPES.direct ? (
                        <DirectHeader {...headerProps} />
                    ) : (
                        <AgencyHeader accountType={accountType} {...headerProps} />
                    )}
                </div>
            )}
        </div>
        </ActiveLayerContextProvider>
    );
};

export {CmHeader};

import React from 'react';
import {AgencyHeader} from './components/Agency/AgencyHeader';
import {DirectHeader} from './components/Direct/DirectHeader';
import './CmHeader.scss';
import {CHROME_OPTIONS_TYPES, ACCOUNT_TYPES} from './CmHeader.constants';
import {Notification, Permissions, NotificationInboxActions, AccountType, ActivePage, Client} from './CmHeader.types';
import {ActiveLayerContextProvider} from './ActiveLayerContext';
import {HeaderUserDataProvider} from './HeaderUserDataContext';
import {ActivePageContextProvider} from './ActivePageContext';
import {NotificationsContextProvider} from './components/Notifications/NotificationsContext';
import {BrowserUnsupportedBanner} from './components/BrowserUnsupportedBanner';
import {SkipLinks} from './components/SkipLinks/SkipLinks';

import 'es7-object-polyfill';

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
    hasErrors?: boolean;
    features?: {[featureId: string]: boolean};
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
        commerce: false,
        isCommerceInNewTab: false,
        setupguide: false,
        chromeOptions: CHROME_OPTIONS_TYPES.all,
        notificationCenter: false,
    },
    siteName = 'Site',
    hasErrors,
    features,
}: CmHeaderProps) => {
    const backgroundHexColor = backgroundColor || '#19a9e5';

    const {chromeOptions, admin, isCommerceInNewTab} = permissions;

    const isAdmin = admin;

    const normalizedPermissions = lowerCasePermissions(permissions) as Permissions;

    const lowerCaseChromeOptions = chromeOptions ? chromeOptions.toLowerCase() : chromeOptions;

    const headerUserData = {
        accountId,
        accountType,
        siteName,
        clientId,
        clientName,
        permissions: {
            ...normalizedPermissions,
            chromeOptions: lowerCaseChromeOptions,
            isAdmin,
            nonadmin: !admin,
            isCommerceInNewTab,
        },
        email,
        name,
        billingPlanSelected,
        clients,
        logoUrl,
        billingPlanSource,
        features,
    }

    const headerProps = {
        backgroundColor: backgroundHexColor,
        hasErrors,
    };

    return (
        <HeaderUserDataProvider headerUserData={headerUserData}>
            <ActivePageContextProvider activePage={active}>
                <ActiveLayerContextProvider>
                    <NotificationsContextProvider notifications={notifications} notificationsActions={actions}>
                    <div className="cmds-site-header">
                        {lowerCaseChromeOptions !== CHROME_OPTIONS_TYPES.none && (
                            <div>
                                <BrowserUnsupportedBanner />
                                <SkipLinks />

                                {accountType === ACCOUNT_TYPES.direct ? (
                                    <DirectHeader {...headerProps} />
                                ) : (
                                    <AgencyHeader {...headerProps} />
                                )}
                            </div>
                        )}
                    </div>
                    </NotificationsContextProvider>
                </ActiveLayerContextProvider>
            </ActivePageContextProvider>
        </HeaderUserDataProvider>
    );
};

export {CmHeader};

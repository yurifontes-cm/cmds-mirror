import React from 'react';
import {AgencyHeader} from './components/Agency/AgencyHeader';
import {DirectHeader} from './components/Direct/DirectHeader';
import './CmHeader.scss';
import {CHROME_OPTIONS_TYPES, ACCOUNT_TYPES} from './CmHeader.constants';
import {
    Notification,
    Permissions,
    NotificationInboxActions,
    AccountType,
    Client,
    EmittedEvents,
} from './CmHeader.types';
import {ActivePage} from './CmHeader.types';
import {ActiveLayerContextProvider} from './ActiveLayerContext';
import {HeaderUserDataProvider} from './HeaderUserDataContext';
import {ActivePageContextProvider} from './ActivePageContext';
import {ExternalActiveLayerContextProvider} from './ExternalActiveLayerContext';
import {NotificationsContextProvider} from './components/Notifications/NotificationsContext';
import {SkipLinks} from './components/SkipLinks/SkipLinks';
import {ExternalLayer} from './components/ExternalLayer';

export interface CmHeaderProps {
    /** accountType - handled by the request  */
    accountType: AccountType;
    /** accountId - handled by the request  */
    accountId: string;
    /** A set of actions for the notification inbox */
    actions: NotificationInboxActions;
    /** Allows you to set the active page in the navigation */
    active: ActivePage;
    /** Background colour - sets the background of the agency/multi team header - handled by the request */
    backgroundColor: string;
    /** Boolean to show the billing lozenge - handled by the request */
    billingPlanSelected: boolean;
    /** Billing plan source - handled by the request */
    billingPlanSource: string;
    /** clientId - handled by the request */
    clientId: string;
    /** Shows the client name - handled by the request */
    clientName: string;
    /** Custom slot for added content next to the member navigation */
    customSlot?: React.ReactNode;
    /** Email address - handled by the request */
    email: string;
    /** client list - handled by the request */
    clients: Client[];
    /** logoUrl - handled by the request */
    logoUrl: string;
    /** name - handled by the request */
    name: string;
    /** notifications - handled by the notification request */
    notifications: Notification[];
    /** hooks into any events fired by CM Header for use with tracking */
    onEventEmitted?: (eventName: EmittedEvents) => void;
    /** permissions - handled by the request */
    permissions: Permissions;
    /** client siteName - handled by the request */
    siteName: string;
    /** hasErrors - handled by the request */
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
    customSlot,
    billingPlanSource,
    backgroundColor,
    billingPlanSelected = true,
    clients = [],
    email = 'blackhole@myemail.com',
    name = '',
    clientName,
    logoUrl,
    notifications = [],
    onEventEmitted = (eventName) => {},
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
        agencyoverview: false,
        search: false,
        clientsettingsrefresh: false,
        smssettingspage: false,
        managefeatures: false,
        chromeOptions: CHROME_OPTIONS_TYPES.all,
        marketingmonitor: false,
        websitebuilder: false,
        notificationCenter: false,
        integrationsinmembernav: false,
        signupforms: false,
    },
    siteName = 'Site',
    hasErrors,
}: CmHeaderProps) => {
    const backgroundHexColor = backgroundColor || '#19a9e5';

    const {chromeOptions, admin, isCommerceInNewTab} = permissions;

    const isAdmin = admin;

    const normalizedPermissions = lowerCasePermissions(permissions) as Permissions;

    const lowerCaseChromeOptions = chromeOptions ? chromeOptions.toLowerCase() : chromeOptions;

    const {search} = normalizedPermissions;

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
    };

    const headerProps = {
        backgroundColor: backgroundHexColor,
        hasErrors,
        onEventEmitted,
        customSlot,
    };

    return (
        <HeaderUserDataProvider headerUserData={headerUserData}>
            <ActivePageContextProvider activePage={active}>
                <ExternalActiveLayerContextProvider>
                    <ExternalLayer>
                        <ActiveLayerContextProvider>
                            <NotificationsContextProvider notifications={notifications} notificationsActions={actions}>
                                <div className="cmds-site-header">
                                    {lowerCaseChromeOptions !== CHROME_OPTIONS_TYPES.none && (
                                        <div>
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
                    </ExternalLayer>
                </ExternalActiveLayerContextProvider>
            </ActivePageContextProvider>
        </HeaderUserDataProvider>
    );
};

export {CmHeader};

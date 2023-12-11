import React from 'react';
import {AgencyHeader} from './AgencyHeader';
import './CmHeader.scss';
import {CHROME_OPTIONS_TYPES} from '../../CmHeader.constants';
import {Notification, Permissions, NotificationInboxActions, AccountType, Client} from '../../CmHeader.types';
import {ActivePage} from '../../CmHeader.types';
import {ActiveLayerContextProvider} from '../../ActiveLayerContext';
import {AgencyHeaderUserDataProvider} from '../../AgencyHeaderUserDataContext'
import {ActivePageContextProvider} from '../../ActivePageContext';
import {ExternalActiveLayerContextProvider} from '../../ExternalActiveLayerContext';
import {NotificationsContextProvider} from '../Notifications/NotificationsContext';
import {SkipLinks} from '../SkipLinks/SkipLinks';
import {ExternalLayer} from '../ExternalLayer';

// follows same rules as CM header mostly
const lowerCasePermissions = (permissions: Permissions) => {
    return Object.keys(permissions).reduce((acc, permissionKey: string) => {
        return {
            ...acc,
            [permissionKey.toLowerCase()]: permissions[permissionKey],
        };
    }, {});
};

export interface CmAgencyAdminHeaderProps {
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
   /** permissions - handled by the request */
   permissions: Permissions;
   /** client siteName - handled by the request */
   siteName: string;
   /** hasErrors - handled by the request */
   hasErrors?: boolean;
}
// QUESTIONS: why is there no active page for 'clients'?

const CmAgencyAdminHeader = ({
    accountId,
    actions,
    active = 'billing',
    billingPlanSource,
    customSlot,
    backgroundColor,
    billingPlanSelected = true,
    clients = [],
    email = 'blackhole@myemail.com',
    name = '',
    logoUrl,
    notifications = [],
    permissions = {
        admin: true,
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
        search: false,
        clientsettingsrefresh: false,
        smssettingspage: false,
        managefeatures: false,
        chromeOptions: CHROME_OPTIONS_TYPES.all,
        notificationCenter: false,
        useInsightsMonolith: false,
        appSwitcher: false,
    },
    siteName = 'Site',
    hasErrors,
}: CmAgencyAdminHeaderProps) => {
    const backgroundHexColor = backgroundColor || '#19a9e5';

    const {chromeOptions, admin, isCommerceInNewTab} = permissions;

    const isAdmin = admin;

    const normalizedPermissions = lowerCasePermissions(permissions) as Permissions;

    const lowerCaseChromeOptions = chromeOptions ? chromeOptions.toLowerCase() : chromeOptions;

    const headerUserData = {
        accountId,
        billingPlanSource,
        siteName,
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
    };

    const headerProps = {
        backgroundColor: backgroundHexColor,
        hasErrors,
        customSlot,
    };

    return (
        <AgencyHeaderUserDataProvider headerUserData={headerUserData}>
            <ActivePageContextProvider activePage={active}>
                <ExternalActiveLayerContextProvider>
                    <ExternalLayer>
                        <ActiveLayerContextProvider>
                            <NotificationsContextProvider notifications={notifications} notificationsActions={actions}>
                                <div className="cmds-site-header">
                                    {lowerCaseChromeOptions !== CHROME_OPTIONS_TYPES.none && (
                                        <div>
                                            <SkipLinks />
                                            <AgencyHeader {...headerProps} />
                                        </div>
                                    )}
                                </div>
                            </NotificationsContextProvider>
                        </ActiveLayerContextProvider>
                    </ExternalLayer>
                </ExternalActiveLayerContextProvider>
            </ActivePageContextProvider>
        </AgencyHeaderUserDataProvider>
    );
}

export {CmAgencyAdminHeader};
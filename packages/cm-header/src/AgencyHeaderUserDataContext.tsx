import React from 'react';
import {ACCOUNT_TYPES} from './CmHeader.constants';
import {AccountType, Client, ChromeOptions} from './CmHeader.types';

export type AgencyPermissions = {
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
    useInsightsMonolith: boolean;
    appSwitcher: boolean;
};

type AgencyHeaderUserData = {
    accountId: string;
    billingPlanSelected: boolean;
    billingPlanSource: string;
    email: string;
    clients: Client[];
    logoUrl: string;
    name: string;
    permissions: AgencyPermissions;
    siteName: string;
};

type additionalHeaderData = {
    isDirectAccount: boolean;
    isTabsMode: boolean;
};

type AgencyHeaderDataContextProps = Partial<AgencyHeaderUserData & additionalHeaderData>;

export const AgencyHeaderUserDataContext = React.createContext<AgencyHeaderDataContextProps>({});

interface AgencyHeaderUserDataProviderProps {
    children: React.ReactNode;
    headerUserData: AgencyHeaderUserData;
}

function AgencyHeaderUserDataProvider({children, headerUserData}: AgencyHeaderUserDataProviderProps) {
    const {permissions} = headerUserData;

    const {chromeOptions} = permissions;

    const isTabsMode = chromeOptions === 'tabs';

    return (
        <AgencyHeaderUserDataContext.Provider
            value={{
                ...headerUserData,
                isDirectAccount: false,
                isTabsMode,
            }}>
            {children}
        </AgencyHeaderUserDataContext.Provider>
    );
}

export {AgencyHeaderUserDataProvider};

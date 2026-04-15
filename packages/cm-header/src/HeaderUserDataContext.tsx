import React from 'react';
import {ACCOUNT_TYPES} from './CmHeader.constants';
import {AccountType, Client, ChromeOptions} from './CmHeader.types';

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

type HeaderUserData = {
    accountType: AccountType;
    accountId: string;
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
};

type additionalHeaderData = {
    isDirectAccount: boolean;
    isTabsMode: boolean;
};

type HeaderDataContextProps = Partial<HeaderUserData & additionalHeaderData>;

export const HeaderUserDataContext = React.createContext<HeaderDataContextProps>({});

interface HeaderUserDataProviderProps {
    children: React.ReactNode;
    headerUserData: HeaderUserData;
}

function HeaderUserDataProvider({children, headerUserData}: HeaderUserDataProviderProps) {
    const {accountType, permissions} = headerUserData;

    const isDirectAccount = accountType === ACCOUNT_TYPES.direct;

    const {chromeOptions} = permissions;

    const isTabsMode = chromeOptions === 'tabs';

    return (
        <HeaderUserDataContext.Provider
            value={{
                ...headerUserData,
                isDirectAccount,
                isTabsMode,
            }}>
            {children}
        </HeaderUserDataContext.Provider>
    );
}

export {HeaderUserDataProvider};

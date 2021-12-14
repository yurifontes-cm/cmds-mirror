import React from 'react';
import {ActivePage} from './CmHeader.types';
import {AGENCY_ADMIN_PAGES} from './CmHeader.constants';

interface ActivePageContextProps {
    activePage: ActivePage;
    isAgencyAdminPageActive: boolean;
}

const ActivePageContext = React.createContext<ActivePageContextProps>({
    activePage: 'overview',
    isAgencyAdminPageActive: false,
});

interface ActivePageContextProvider {
    children: React.ReactNode;
    activePage: ActivePage;
}

function ActivePageContextProvider({children, activePage}: ActivePageContextProvider) {

    const isAgencyAdminPageActive = AGENCY_ADMIN_PAGES.includes(activePage);

    return (
        <ActivePageContext.Provider
            value={{activePage, isAgencyAdminPageActive}}>
            {children}
        </ActivePageContext.Provider>
    )
}

export {ActivePageContextProvider, ActivePageContext};
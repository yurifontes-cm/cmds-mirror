import React, {useContext} from 'react';
import classNames from 'classnames';
import {AgencyPanel} from './AgencyPanel';
import {hexToRgb} from '@cm-utils/hex-to-rgb';
import {ACCOUNT_TYPES, AGENCY_ADMIN_PAGES} from '../CmHeader.constants';
import {SiteNavigation} from './SiteNavigation';
import {SiteNavigationPanel} from './SiteNavigationPanel';
import {createAgencySiteNavigationSecondaryLinks} from '../CmHeader.paths';
import {AccountType, ActivePage, Client, Permissions, Notification, NotificationInboxActions} from '../CmHeader.types';
import {ActiveLayerContext} from '../ActiveLayerContext';
import './agency-header.scss';


const isLightHeader = (backgroundColor: string) => {
    const {red, green, blue} = hexToRgb(backgroundColor);

    const yiq = (red * 299 + green * 587 + blue * 114) / 1000;

    const MONOLITH_BRIGHTNESS_TEXT_SETTING = 173;

    return yiq > MONOLITH_BRIGHTNESS_TEXT_SETTING;
};

interface AgencyHeaderProps {
    accountId: string;
    accountType: AccountType;
    actions: NotificationInboxActions;
    active: ActivePage;
    email: string;
    clientId: string;
    backgroundColor: string;
    clientName: string;
    clients: Client[];
    logoUrl: string;
    siteName: string;
    permissions: Permissions;
    name: string;
    notifications: Notification[];
}

const AgencyHeader = ({
    accountId,
    accountType,
    actions,
    active,
    email,
    clientId,
    backgroundColor,
    clientName,
    clients,
    logoUrl,
    siteName,
    permissions,
    name,
    notifications,
}: AgencyHeaderProps) => {
    const {isHeaderLayerActive} = useContext(ActiveLayerContext);

    const {chromeOptions} = permissions;

    const isTabsMode = chromeOptions === 'tabs';

    const isAgencyAdmin = AGENCY_ADMIN_PAGES.includes(active);

    return (
        <header
            className={classNames({
                'cmds-cm-header': true,
                'is-layer-active': isHeaderLayerActive,
                'qa-site-header': true,
                't-light-header': isLightHeader(backgroundColor),
            })}
            role="banner">
            {!isTabsMode && (
                <AgencyPanel
                    accountId={accountId}
                    accountType={accountType}
                    actions={actions}
                    active={active}
                    backgroundColor={backgroundColor}
                    clientId={clientId}
                    clientName={clientName}
                    clients={clients}
                    email={email}
                    isAgencyAdmin={isAgencyAdmin}
                    permissions={permissions}
                    logoUrl={logoUrl}
                    name={name}
                    notifications={notifications}
                    siteName={siteName}
                />
            )}
            {!isAgencyAdmin && (
                <SiteNavigationPanel isAgencyClient={true}>
                    <SiteNavigation
                        accountType={ACCOUNT_TYPES.agency}
                        active={active}
                        clientId={clientId}
                        permissions={permissions}
                    />
                    <nav aria-label="Sub navigation" className="qa-agency-secondary-links" role="navigation">
                        <ul className="cmds-header__site-navigation-secondary">
                            {createAgencySiteNavigationSecondaryLinks(clientId)
                                .filter((item) => {

                                    const hasNoPermissionRequirement = item.permissions.length === 0;

                                    if (hasNoPermissionRequirement) {
                                        return true;
                                    }

                                    return (
                                        permissions.admin ||
                                        item.permissions.every((permission) => permissions[permission] as boolean) && !isTabsMode
                                    );
                                })
                                .map(({name: linkName, link, qaHook}, index) => {
                                    return (
                                        <li key={`agencySiteNavigation-${index}`}>
                                            <a
                                                className={classNames({
                                                    'cmds-header__site-navigation-secondary-link': true,
                                                    'cmds-header__site-navigation-link--agency': true,
                                                    [`qa-drop-down-menu-list-link-${qaHook || name}`]: true,
                                                })}
                                                href={link}>
                                                <span>{linkName}</span>
                                            </a>
                                        </li>
                                    );
                                })}
                        </ul>
                    </nav>
                </SiteNavigationPanel>
            )}
        </header>
    );
};

export {AgencyHeader};

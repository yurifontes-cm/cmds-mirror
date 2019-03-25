import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {AgencyPanel} from './AgencyPanel';
import {hexToRgb} from '@cm-utils/hex-to-rgb';
import {ACCOUNT_TYPES, AGENCY_ADMIN_PAGES} from '../CmHeader.constants';
import {SiteNavigation} from './SiteNavigation';
import {SiteNavigationPanel} from './SiteNavigationPanel';
import {createAgencySiteNavigationSecondaryLinks} from '../CmHeader.paths';
import {AccountType, ActivePage, Client, Permissions} from '../CmHeader.types';
import './agency-header.scss';

const isLightHeader = (backgroundColor: string) => {
    const {red, green, blue} = hexToRgb(backgroundColor);

    const yiq = (red * 299 + green * 587 + blue * 114) / 1000;

    const MONOLITH_BRIGHTNESS_TEXT_SETTING = 173;

    return yiq > MONOLITH_BRIGHTNESS_TEXT_SETTING;
};

interface Props {
    accountType: AccountType;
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
}

class AgencyHeader extends PureComponent<Props> {
    render() {
        const {
            accountType,
            active,
            email,
            clientId,
            backgroundColor,
            clientName,
            clients,
            logoUrl,
            siteName,
            permissions,
            name
        } = this.props;

        const {chromeOptions} = permissions;

        const isTabsMode = chromeOptions === 'Tabs';

        const isAgencyAdmin = AGENCY_ADMIN_PAGES.includes(active);

        return (
            <header
                className={classNames({
                    'c-site-header': true,
                    'c-site-header--agency': true,
                    'c-site-header--agency-admin': isAgencyAdmin,
                    'c-site-header--agency-client': true,
                    'qa-site-header': true,
                    't-light-header': isLightHeader(backgroundColor)
                })}
                role="banner"
            >
                {!isTabsMode && (
                    <AgencyPanel
                        accountType={accountType}
                        active={active}
                        backgroundColor={backgroundColor}
                        clientId={clientId}
                        clientName={clientName}
                        clients={clients}
                        email={email}
                        isAgencyAdmin={isAgencyAdmin}
                        logoUrl={logoUrl}
                        name={name}
                        siteName={siteName}
                    />
                )}
                {!isAgencyAdmin && (
                    <SiteNavigationPanel isAgencyClient={true}>
                        <SiteNavigation accountType={ACCOUNT_TYPES.agency} active={active} clientId={clientId} permissions={permissions} />

                        <nav aria-label="Sub navigation" className="qa-agency-secondary-links" role="navigation">
                            <ul className="cmds-header__site-navigation-secondary">
                                {createAgencySiteNavigationSecondaryLinks(clientId).map(({name: linkName, link, qaHook}, index) => {
                                    return (
                                        <li key={`agencySiteNavigation-${index}`}>
                                            <a
                                                className={classNames({
                                                    'cmds-header__site-navigation-secondary-link': true,
                                                    'cmds-header__site-navigation-link--agency': true,
                                                    [`qa-drop-down-menu-list-link-${qaHook || name}`]: true
                                                })}
                                                href={link}
                                            >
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
    }
}

export {AgencyHeader};

import React, {useContext} from 'react';
import {DirectLogo} from '../Direct/DirectLogo';
import {Indicator} from '../Indicator/Indicator';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import classNames from 'classnames';
import {createAgencySiteNavigationSecondaryLinks, createSiteNavigationLinks, createRefreshAgencySiteSmallScreenNavigationSecondaryLinks, createRefreshedAgencySiteNavigationSecondaryLinks} from '../../CmHeader.paths';
import {Permissions, ActivePage} from '../../CmHeader.types';
import {ActivePageContext} from '../../ActivePageContext';
import {NAVIGATION_PAGE} from '../../CmHeader.constants';
import {CollapsedMenu} from '../CollapsedMenu';
import {SettingsMenu} from '../SettingsMenu';

import './SiteNavigation.scss';
import {TakeoverAgencyClientNavigation} from '../Agency/TakeoverAgencyClientNavigation';

const shouldShowIndicator = (permissions: Permissions, pageId: string, active: ActivePage): boolean =>
    Boolean(pageId === 'overview' && permissions.setupguide && active !== 'overview');

const shouldOpenInNewTab = (permissions: Permissions, id: string): boolean =>
    id === NAVIGATION_PAGE.commerce && permissions?.isCommerceInNewTab;

const shouldDisplayAlternativeSettings = (permissions: Permissions) => {
    return permissions.clientsettingsrefresh;
}

interface SiteNavigationProps {
    hasErrors?: boolean;
}

type NavigationLink = {
    name: string;
    link: string;
    id: string;
    qaOverride?: string;
};

const getNavigationLinks = (clientId: string, permissions: Permissions) => {
    return createSiteNavigationLinks(clientId!).filter(({id}) => {
        return Boolean(permissions![id]);
    });
};

const getAgencyClientSubNavigationLinks = (clientId: string, permissions: Permissions, isTabsMode: boolean) => {
    return createAgencySiteNavigationSecondaryLinks(clientId!).filter((item) => {
        const hasNoPermissionRequirement = item.permissions.length === 0;

        if (hasNoPermissionRequirement) {
            return true;
        }

        return (
            permissions!.admin ||
            (item.permissions.every((permission) => permissions![permission] as boolean) && !isTabsMode)
        );
    });
};

const getAgencyRefreshSiteSmallSubNavigationLinks = (clientId: string, permissions: Permissions, isTabsMode: boolean) => {
    return createRefreshAgencySiteSmallScreenNavigationSecondaryLinks(clientId!).filter((item) => {
        const hasNoPermissionRequirement = item.permissions.length === 0;

        if (hasNoPermissionRequirement) {
            return true;
        }

        return (
            permissions!.admin ||
            (item.permissions.every((permission) => permissions![permission] as boolean) && !isTabsMode)
        );
    });
};

const getAgencyRefreshedSubNavigationLinks = (clientId: string, permissions: Permissions, isTabsMode: boolean) => {
    return createRefreshedAgencySiteNavigationSecondaryLinks(clientId!).filter((item) => {
        const hasNoPermissionRequirement = item.permissions.length === 0;

        if (hasNoPermissionRequirement) {
            return true;
        }

        if (item.id === 'smssetup') {
            return permissions!.admin &&
            (item.permissions.every((permission) => permissions![permission] as boolean) && !isTabsMode)
        }

        return (
            permissions!.admin ||
            (item.permissions.every((permission) => permissions![permission] as boolean) && !isTabsMode)
        );
    });
}

const SiteNavigation = ({hasErrors}: SiteNavigationProps) => {
    const {activePage} = useContext(ActivePageContext);
    const {permissions, isDirectAccount, clientId, isTabsMode, clientName} = useContext(HeaderUserDataContext);

    const siteLinksWithPermissions = getNavigationLinks(clientId!, permissions!);

    const agencyClientSubNavigation = !isDirectAccount
        ? getAgencyClientSubNavigationLinks(clientId!, permissions!, isTabsMode!)
        : undefined;

    const agencyClientSmallScreenSubNavigation = shouldDisplayAlternativeSettings(permissions!)
        ? getAgencyRefreshSiteSmallSubNavigationLinks(clientId!, permissions!, isTabsMode!)
        : agencyClientSubNavigation;

    return (
        <React.Fragment>
            <nav aria-label="Main navigation" className="cmds-site-navigation">
                <div className="cmds-site-navigation__small-screen-wrapper">
                    {isDirectAccount && !hasErrors ? <DirectLogo /> : null}
                    <CollapsedMenu
                        links={siteLinksWithPermissions.map((linkWithPermisions) => {
                            return {...linkWithPermisions, qaHook: linkWithPermisions.qaOverride};
                        })}
                        secondaryLinks={agencyClientSmallScreenSubNavigation}
                        title={isDirectAccount ? undefined : clientName}
                    />
                    {!isDirectAccount && !isTabsMode ? <TakeoverAgencyClientNavigation /> : null}
                </div>

                <ul className="cmds-site-navigation__large-screen-wrapper" id="main-nav">
                    {isDirectAccount && !hasErrors && (
                        <li>
                            <DirectLogo />
                        </li>
                    )}
                    {siteLinksWithPermissions.map(({name, link, id, qaOverride}: NavigationLink) => (
                        <li key={`site-navigation-${id}`}>
                            <a
                                className={classNames({
                                    'cmds-site-navigation__link': true,
                                    'cmds-site-navigation__link--direct': isDirectAccount,
                                    'cmds-site-navigation__link--agency': !isDirectAccount,
                                    [`qa-nav-main-link-${qaOverride ?? name}`]: true,
                                    'is-active': activePage === id,
                                })}
                                href={link}
                                title={name}
                                {...(shouldOpenInNewTab(permissions!, id) && {target: '_blank'})}>
                                <span>{name}</span>
                                {shouldShowIndicator(permissions!, id, activePage) && <Indicator />}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            {!isDirectAccount ? (
                <React.Fragment>
                    {shouldDisplayAlternativeSettings(permissions!)
                    ? <SettingsMenu links={getAgencyRefreshedSubNavigationLinks(clientId!, permissions!, isTabsMode!)} />
                    : <nav
                            aria-label="Sub navigation"
                            className="qa-agency-secondary-links cmds-site-navigation__large-screen-wrapper"
                            role="navigation">
                        <ul className="cmds-header__site-navigation-secondary">
                            {agencyClientSubNavigation!.map(({name: linkName, link, qaHook, id}, index) => {
                                return (
                                    <li key={`agencySiteNavigation-${index}`}>
                                        <a
                                            className={classNames({
                                                'cmds-header__site-navigation-secondary-link': true,
                                                'cmds-header__site-navigation-link--agency': true,
                                                'is-active': activePage === id,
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
}
                </React.Fragment>
            ) : null}
        </React.Fragment>
    );
};

export {SiteNavigation, getNavigationLinks, getAgencyClientSubNavigationLinks, getAgencyRefreshSiteSmallSubNavigationLinks, getAgencyRefreshedSubNavigationLinks};

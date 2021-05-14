import React, {useContext} from 'react';
import {DirectLogo} from '../Direct/DirectLogo';
import {Indicator} from '../Indicator/Indicator';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import classNames from 'classnames';
import {createSiteNavigationLinks} from '../../CmHeader.paths';
import {Permissions, ActivePage} from '../../CmHeader.types';
import {ActivePageContext} from '../../ActivePageContext';
import {NAVIGATION_PAGE, FEATURE_FOR_CLIENT_OVERVIEW_UX_REFRESH} from '../../CmHeader.constants';

import './SiteNavigation.scss';

const shouldShowIndicator = (permissions: Permissions, pageId: string, active: ActivePage): boolean =>
    Boolean(pageId === 'overview' && permissions.setupguide && active !== 'overview');

const shouldOpenInNewTab = (permissions: Permissions, id: string): boolean =>
    id === NAVIGATION_PAGE.commerce && permissions?.isCommerceInNewTab;

interface SiteNavigationProps {
    hasErrors?: boolean;
}

type NavigationLink = {
    name: string;
    link: string;
    id: string;
    qaOverride?: string;
};

const SiteNavigation = ({hasErrors}: SiteNavigationProps) => {
    const {activePage} = useContext(ActivePageContext);
    const {permissions, isDirectAccount, clientId, features} = useContext(HeaderUserDataContext);
    const useLegacyOverviewPageInNav = !(features || {})[FEATURE_FOR_CLIENT_OVERVIEW_UX_REFRESH];

    return (
        <nav aria-label="Main navigation">
            <ul className="cmds-header__site-navigation" id="main-nav">
                {isDirectAccount && !hasErrors && (
                    <li>
                        <DirectLogo />
                    </li>
                )}
                {createSiteNavigationLinks(clientId!, useLegacyOverviewPageInNav)
                    .filter(({id}) => {
                        return Boolean(permissions![id]);
                    })
                    .map(({name, link, id, qaOverride}: NavigationLink) => (
                        <li key={`site-navigation-${id}`}>
                            <a
                                className={classNames({
                                    'cmds-header__site-navigation-link': true,
                                    'cmds-header__site-navigation-link--direct': isDirectAccount,
                                    'cmds-header__site-navigation-link--agency': !isDirectAccount,
                                    [`qa-nav-main-link-${qaOverride ?? name}`]: true,
                                    'is-active': activePage === id,
                                })}
                                href={link}
                                title={name}
                                {...(shouldOpenInNewTab(permissions!, id) && {target: '_blank'})}
                            >
                                <span>{name}</span>
                                {shouldShowIndicator(permissions!, id, activePage) && <Indicator />}
                            </a>
                        </li>
                    ))}
            </ul>
        </nav>
    );
};

export {SiteNavigation};

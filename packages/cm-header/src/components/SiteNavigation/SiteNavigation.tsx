import React, {useContext} from 'react';
import {DirectLogo} from '../Direct/DirectLogo';
import {Indicator} from '../Indicator/Indicator';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import classNames from 'classnames';
import {createSiteNavigationLinks} from '../../CmHeader.paths';
import {Permissions, ActivePage} from '../../CmHeader.types';
import {ActivePageContext} from '../../ActivePageContext';
import {NAVIGATION_PAGE} from '../../CmHeader.constants';

import './SiteNavigation.scss';
import {CollapsedMenu} from '../CollapsedMenu';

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

const getNavigationLinks = (clientId: string, permissions: Permissions) => {
    return createSiteNavigationLinks(clientId!).filter(({id}) => {
        return Boolean(permissions![id]);
    });
};

const SiteNavigation = ({hasErrors}: SiteNavigationProps) => {
    const {activePage} = useContext(ActivePageContext);
    const {permissions, isDirectAccount, clientId} = useContext(HeaderUserDataContext);

    const siteLinksWithPermissions = getNavigationLinks(clientId!, permissions!);

    return (
        <nav aria-label="Main navigation">
            <div className="cmds-header__device-navigation">
                {isDirectAccount && !hasErrors && <DirectLogo />}
                <CollapsedMenu links={siteLinksWithPermissions} />
            </div>

            <ul className="cmds-header__site-navigation" id="main-nav">
                {isDirectAccount && !hasErrors && (
                    <li>
                        <DirectLogo />
                    </li>
                )}
                {siteLinksWithPermissions.map(({name, link, id, qaOverride}: NavigationLink) => (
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
                            {...(shouldOpenInNewTab(permissions!, id) && {target: '_blank'})}>
                            <span>{name}</span>
                            {shouldShowIndicator(permissions!, id, activePage) && <Indicator />}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export {SiteNavigation, getNavigationLinks};

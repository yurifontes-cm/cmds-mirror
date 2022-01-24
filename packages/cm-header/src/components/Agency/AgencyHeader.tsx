import React, {useContext} from 'react';
import classNames from 'classnames';
import {AgencyPanel} from './AgencyPanel';
import {hexToRgb} from '@cm-utils/hex-to-rgb';
import {SiteNavigation, SiteNavigationPanel} from '../SiteNavigation';
import {createAgencySiteNavigationSecondaryLinks} from '../../CmHeader.paths';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {ActivePageContext} from '../../ActivePageContext';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import './AgencyHeader.scss';

const isLightHeader = (backgroundColor: string) => {
    const {red, green, blue} = hexToRgb(backgroundColor);

    const yiq = (red * 299 + green * 587 + blue * 114) / 1000;

    const MONOLITH_BRIGHTNESS_TEXT_SETTING = 173;

    return yiq > MONOLITH_BRIGHTNESS_TEXT_SETTING;
};

interface AgencyHeaderProps {
    backgroundColor: string;
}

const AgencyHeader = ({backgroundColor}: AgencyHeaderProps) => {
    const {isHeaderLayerActive} = useContext(ActiveLayerContext);
    const {clientId, permissions, name, isTabsMode} = useContext(HeaderUserDataContext);

    const {isAgencyAdminPageActive, activePage} = useContext(ActivePageContext);

    return (
        <header
            className={classNames({
                'cmds-cm-header': true,
                'is-layer-active': isHeaderLayerActive,
                'qa-site-header': true,
                't-light-header': isLightHeader(backgroundColor),
                'cmds-cm-header--agency': true,
            })}
            role="banner">
            {!isTabsMode && <AgencyPanel backgroundColor={backgroundColor} />}
            {!isAgencyAdminPageActive && (
                <SiteNavigationPanel isAgencyClient={true}>
                    <SiteNavigation />
                    <nav aria-label="Sub navigation" className="qa-agency-secondary-links" role="navigation">
                        <ul className="cmds-header__site-navigation-secondary">
                            {createAgencySiteNavigationSecondaryLinks(clientId!)
                                .filter((item) => {
                                    const hasNoPermissionRequirement = item.permissions.length === 0;

                                    if (hasNoPermissionRequirement) {
                                        return true;
                                    }

                                    return (
                                        permissions!.admin ||
                                        (item.permissions.every((permission) => permissions![permission] as boolean) &&
                                            !isTabsMode)
                                    );
                                })
                                .map(({name: linkName, link, qaHook, id}, index) => {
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
                </SiteNavigationPanel>
            )}
        </header>
    );
};

export {AgencyHeader};

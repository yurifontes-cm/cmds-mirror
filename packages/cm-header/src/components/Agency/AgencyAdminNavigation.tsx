import React, {useContext} from 'react';
import classNames from 'classnames';
import {AgencyLogo} from './AgencyLogo';
import {createAgencyAdminLinks} from '../../CmHeader.paths';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ActivePageContext} from '../../ActivePageContext';
import './AgencyAdminNavigation.scss';

const AgencyAdminNavigation = () => {
    const {activePage} = useContext(ActivePageContext);
    const {accountId, logoUrl, siteName, permissions, clientId} = useContext(HeaderUserDataContext);

    return (
        <ul className="cmds-agency-admin-navigation qa-agency-admin-navigation" id="main-nav">
            <li>
                <AgencyLogo logoUrl={logoUrl} siteName={siteName} />
            </li>
            {createAgencyAdminLinks(accountId!, clientId!, permissions!)
                .filter((item) => {
                    const hasNoPermissionRequirement = item.permissions.length === 0;

                    if (hasNoPermissionRequirement) {
                        return true;
                    }

                    // as this area is already gated by admin permissions we have no admin check
                    return item.permissions.every((permission) => permissions![permission] as boolean);
                })
                .map(({name: linkName, id, link, qaHook}, index) => (
                    <li key={`${id}-${index}`}>
                        <a
                            className={classNames({
                                'cmds-agency-admin-navigation__link': true,
                                [`qa-nav-main-link-${qaHook}`]: true,
                                'is-active': activePage === id,
                                'cmds-agency-admin-navigation__large-screen-size': true,
                            })}
                            href={link}
                            rel={id}>
                            <span>{linkName}</span>
                        </a>
                    </li>
                ))}
        </ul>
    );
};

export {AgencyAdminNavigation};

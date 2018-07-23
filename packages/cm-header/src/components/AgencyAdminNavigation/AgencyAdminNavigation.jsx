import React from 'react';
import classNames from 'classnames';
import {AgencyLogo} from '../AgencyLogo';
import {agencyAdminLinks} from '../../CMHeader.links';

const AgencyAdminNavigation = ({active, logoUrl, siteName, name}) => {
    return (
        <ul className="c-nav-main qa-agency-admin-navigation"
            id="main-nav">
            <li>
                <AgencyLogo logoUrl={logoUrl}
                    name={name}
                    siteName={siteName} />
            </li>
            {agencyAdminLinks.map(({name: linkName, id, link, qaHook}) => (
                <li>
                    <a
                        className={classNames({
                            'c-nav-main__link': true,
                            [`qa-nav-main-link-${qaHook}`]: true,
                            'is-active': active === id,
                        })}
                        href={link}
                        rel={id}
                    >
                        <span>{linkName}</span>
                    </a>
                </li>
            ))}
        </ul>
    );
};

export {AgencyAdminNavigation};

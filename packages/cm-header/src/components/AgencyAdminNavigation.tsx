import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {AgencyLogo} from './AgencyLogo';
import {agencyAdminLinks} from '../CmHeader.paths';
import {ActivePage} from '../CmHeader.types';
import './agency-admin-navigation.scss';

interface Props {
    active: ActivePage;
    logoUrl: string;
    siteName: string;
}

class AgencyAdminNavigation extends PureComponent<Props> {
    render() {
        const {active, logoUrl, siteName} = this.props;

        return (
            <ul className="cmds-header__agency-admin-navigation qa-agency-admin-navigation" id="main-nav">
                <li>
                    <AgencyLogo logoUrl={logoUrl} siteName={siteName} />
                </li>
                {agencyAdminLinks.map(({name: linkName, id, link, qaHook}, index) => (
                    <li key={`${id}-${index}`}>
                        <a
                            className={classNames({
                                'cmds-header__agency-admin-link': true,
                                [`qa-nav-main-link-${qaHook}`]: true,
                                'is-active': active === id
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
    }
}

export {AgencyAdminNavigation};

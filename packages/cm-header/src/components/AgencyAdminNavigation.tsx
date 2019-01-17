import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {AgencyLogo} from './AgencyLogo';
import {agencyAdminLinks} from '../CmHeader.paths';
import {ActivePage} from '../CmHeader.types';
interface Props {
    active: ActivePage;
    logoUrl: string;
    siteName: string;
    name: string;
}

class AgencyAdminNavigation extends PureComponent<Props> {
    render() {
        const {active, logoUrl, siteName, name} = this.props;

        return (
            <ul className="c-nav-main qa-agency-admin-navigation" id="main-nav">
                <li>
                    <AgencyLogo logoUrl={logoUrl} siteName={siteName} />
                </li>
                {agencyAdminLinks.map(({name: linkName, id, link, qaHook}, index) => (
                    <li key={`${id}-${index}`}>
                        <a
                            className={classNames({
                                'c-nav-main__link': true,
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

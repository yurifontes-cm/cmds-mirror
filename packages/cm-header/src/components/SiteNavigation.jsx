import React, {PureComponent} from 'react';
import {DirectLogo} from './DirectLogo';
import {ACCOUNT_TYPES} from '../CmHeader.constants';
import classNames from 'classnames';
import {createSiteNavigationLinks} from '../CMHeader.links';

const shouldShowIndicator = (permissions, pageId, active) =>
    Boolean(pageId === 'overview' && permissions.setupguide && active !== 'overview');

class SiteNavigation extends PureComponent {
    render() {
        const {accountType, clientId, permissions, active, theme} = this.props;
        const isDirectAccount = accountType === ACCOUNT_TYPES.direct;

        return (
            <nav aria-label="Main navigation"
                className="l-grid__item">
                <ul className="c-nav-main"
                    id="main-nav">
                    {isDirectAccount && (
                        <li>
                            <DirectLogo theme={theme} />
                        </li>
                    )}
                    {createSiteNavigationLinks(clientId)
                        .filter(({id}) => {
                            return Boolean(permissions[id]);
                        })
                        .map(({name, link, id}) => (
                            <li key={`site-navigation-${id}`}>
                                <a
                                    className={classNames({
                                        'c-nav-main__link': true,
                                        [`qa-nav-main-link-${name}`]: true,
                                        'is-active': active === id,
                                    })}
                                    href={link}
                                    title={name}
                                >
                                    <span>{name}</span>
                                    {shouldShowIndicator(permissions, id, active) && (
                                        <span className="c-indicator c-indicator--red qa-indicator" />
                                    )}
                                </a>
                            </li>
                        ))}
                </ul>
            </nav>
        );
    }
}

export {SiteNavigation};

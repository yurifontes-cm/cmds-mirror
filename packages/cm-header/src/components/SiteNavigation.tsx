import React, {PureComponent} from 'react';
import {DirectLogo} from './DirectLogo';
import {Indicator} from './Indicator';
import {ACCOUNT_TYPES} from '../CmHeader.constants';
import classNames from 'classnames';
import {createSiteNavigationLinks} from '../CmHeader.paths';
import {Permissions, ActivePage, AccountType} from '../CmHeader.types';
import './site-navigation.scss';

const shouldShowIndicator = (permissions: Permissions, pageId: string, active: ActivePage): boolean =>
    Boolean(pageId === 'overview' && permissions.setupguide && active !== 'overview');

interface Props {
    accountType: AccountType;
    clientId: string;
    hasErrors?: boolean;
    permissions: Permissions;
    active: ActivePage;
}

type NavigationLink = {
    name: string;
    link: string;
    id: string;
};

class SiteNavigation extends PureComponent<Props> {
    render() {
        const {accountType, permissions, active, hasErrors} = this.props;
        const isDirectAccount = accountType === ACCOUNT_TYPES.direct;

        return (
            <nav aria-label="Main navigation">
                <ul className="cmds-header__site-navigation" id="main-nav">
                    {isDirectAccount && !hasErrors && (
                        <li>
                            <DirectLogo />
                        </li>
                    )}
                    {createSiteNavigationLinks()
                        .filter(({id}) => {
                            return Boolean(permissions[id]);
                        })
                        .map(({name, link, id}: NavigationLink) => (
                            <li key={`site-navigation-${id}`}>
                                <a
                                    className={classNames({
                                        'cmds-header__site-navigation-link': true,
                                        'cmds-header__site-navigation-link--direct': isDirectAccount,
                                        'cmds-header__site-navigation-link--agency': !isDirectAccount,
                                        [`qa-nav-main-link-${name}`]: true,
                                        'is-active': active === id
                                    })}
                                    href={link}
                                    title={name}
                                >
                                    <span>{name}</span>
                                    {shouldShowIndicator(permissions, id, active) && (
                                        <Indicator />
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

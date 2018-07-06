import React from 'react';
import {ArrowDownIcon} from '@cmds/icon';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {ReactKeyControls} from '@cm-utils/react-key-controls';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {SecondaryMenu} from './SecondaryMenu';
import {ACCOUNT_TYPES} from './CmHeader.constants';
import {Avatar} from './Avatar';
import {ClientMenu} from './ClientMenu';
import classNames from 'classnames';

const I18N = {
    ASSISTANCE_TEXT: 'Open the sub menu with the enter key and close it with the escape key; use the up and down arrow keys to navigate.',
};

const AgencyNavigationLink = ({active, name, qaHook, link, id}) => (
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
            <span>{name}</span>
        </a>
    </li>
);

const agencyAdminLinks = [
    {
        link: '/admin/',
        id: 'admin',
        name: 'Clients',
        qaHook: 'clients',
    },
    {
        link: '/admin/billing/',
        id: 'billing',
        name: 'Billing',
        qaHook: 'billing',
    },
    {
        link: '/admin/customize/',
        id: 'customize',
        name: 'Customize',
        qaHook: 'customize',
    },
    {
        link: '/admin/account/',
        id: 'account',
        name: 'Account Settings',
        qaHook: 'settings',
    },
];

const ClientLogo = ({logoUrl, siteName, name}) => {
    const CDNLocation = 'https://img.createsend1.com';

    const qualifiedSrc = logoUrl && logoUrl.startsWith('http') || !logoUrl ? logoUrl : `${CDNLocation}${logoUrl}`;

    return (
        <a className="c-site-logo"
            href="/admin/"
            rel="home">
            {qualifiedSrc ? (
                <img
                    alt={`${name} logo`}
                    className="c-site-logo__image c-site-logo__image--agency "
                    height="76"
                    src={qualifiedSrc}
                    width="76"
                />
            ) : (
                <strong className="c-site-logo__site-name qa-site-header-site-name">{siteName}</strong>
            )}
        </a>
    );
};

const AgencyNavigationAdmin = ({active, logoUrl, siteName, name}) => {
    return (
        <ul className="c-nav-main"
            id="main-nav">
            <li>
                <ClientLogo logoUrl={logoUrl}
                    name={name}
                    siteName={siteName} />
            </li>
            {agencyAdminLinks.map(adminLink => (<AgencyNavigationLink active={active}
                {...adminLink} />))}
        </ul>
    );
};

const AgencyNavigation = ({logoUrl, siteName, clients, clientName, clientId}) => {

    const isOnlyClient = clients.length === 1;

    return (
        <ul className="c-nav-main"
            id="main-nav">
            <li>
                <ClientLogo logoUrl={logoUrl}
                    name={name}
                    siteName={siteName} />
            </li>
            <li>
                <a className="c-nav-main__link  qa-nav-main-link-clients"
                    href="/admin/"
                    rel="home">
                    <span>Clients</span>
                    <svg
                        className="c-nav-main__link-breadcrumb-arrow"
                        height="100%"
                        height="9"
                        id="nav-main-breadcrumb-arrow"
                        viewBox="0 0 5 8"
                        width="4"
                        width="100%"
                    >
                        <path d="M2.6,4L0.3,1.7c-0.4-0.4-0.4-1,0-1.4C0.5,0.1,0.7,0,1,0c0.3,0,0.5,0.1,0.7,0.3l3,3c0.4,0.4,0.4,1,0,1.4l-3,3c-0.4,0.4-1,0.4-1.4,0c-0.4-0.4-0.4-1,0-1.4L2.6,4" />
                    </svg>
                </a>
            </li>

            <li>
                <ReactToggleActive>
                    {({activeKey, toggleActive}) => (
                        <div className="c-drop-down-menu-container js-menu-button"
                            id="client-list-menu">
                            <button
                                aria-expanded="false"
                                aria-haspopup="true"
                                className={classNames({
                                    'c-nav-main__link': true,
                                    'c-nav-main__link--client-name': true,
                                    'c-drop-down-menu__trigger': true,
                                    'is-visible': !activeKey.default,
                                })}
                                onClick={isOnlyClient ? () => {} : toggleActive()}
                            >
                                <span className="c-nav-main__link__client-name  js-client-name">{clientName}</span>
                                <span className="h-hide-visually">{I18N.ASSISTANCE_TEXT}</span>
                                {!isOnlyClient && (
                                    <ArrowDownIcon className="c-user-name-avatar__arrow c-nav-main__link-drop-down-menu-arrow" />
                                )}
                            </button>
                            {!activeKey.default &&
                                Boolean(clients) && (
                                <ReactClickOutside callback={toggleActive()}
                                    excludeIds={['client-list-menu']}>
                                    <ReactKeyControls
                                        keyMap={{
                                            esc: toggleActive(),
                                            escape: toggleActive(),
                                        }}
                                    >
                                        <ClientMenu clientId={clientId}
                                            clients={clients}
                                            siteName={siteName} />
                                    </ReactKeyControls>
                                </ReactClickOutside>
                            )}
                        </div>
                    )}
                </ReactToggleActive>
            </li>
        </ul>
    );
};

const AgencyHeader = agencyProps => {
    const {active, backgroundColor, email, isAgencyAdmin, name} = agencyProps;

    return (
        <div className="c-site-header__agency-admin"
            style={{backgroundColor}}>
            <div className="l-container">
                <div className="l-grid l-grid--space-between l-grid--align-middle">
                    <nav className="l-grid__item">
                        {isAgencyAdmin ? <AgencyNavigationAdmin {...agencyProps} /> : <AgencyNavigation {...agencyProps} />}
                    </nav>
                    <nav aria-label="My Account navigation"
                        className="l-grid__item">
                        <ul className="c-nav-main c-nav-main--sub">
                            <li>
                                <a
                                    className="c-nav-main__link c-nav-main__link--double-right-spacing  qa-drop-down-menu-list-link-help"
                                    href="/help-doc/campus-home"
                                    rel="noopener"
                                    target="_blank"
                                >
                                    <span>Help</span>
                                </a>
                            </li>
                            <li>
                                <ReactToggleActive>
                                    {({activeKey, toggleActive}) => {
                                        return (
                                            <div className="c-drop-down-menu-container js-menu-button"
                                                id="agency-account-menu">
                                                <button
                                                    aria-expanded="false"
                                                    aria-haspopup="true"
                                                    className={classNames({
                                                        'c-user-name-avatar': true,
                                                        'c-drop-down-menu-container__trigger': true,
                                                        'is-visible': !activeKey.default,
                                                    })}
                                                    onClick={toggleActive()}
                                                >
                                                    <Avatar email={email}
                                                        name={name} />
                                                    <span className="h-hide-visually">{I18N.ASSISTANCE_TEXT}</span>
                                                    <ArrowDownIcon className="c-user-name-avatar__arrow" />
                                                </button>
                                                {!activeKey.default && (
                                                    <ReactClickOutside callback={toggleActive()}
                                                        excludeIds={['agency-account-menu']}>
                                                        <ReactKeyControls
                                                            keyMap={{
                                                                esc: toggleActive(),
                                                                escape: toggleActive(),
                                                            }}
                                                        >
                                                            <div>
                                                                <SecondaryMenu accountType={ACCOUNT_TYPES.agency}
                                                                    active={active} />
                                                            </div>
                                                        </ReactKeyControls>
                                                    </ReactClickOutside>
                                                )}
                                            </div>
                                        );
                                    }}
                                </ReactToggleActive>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export {AgencyHeader};

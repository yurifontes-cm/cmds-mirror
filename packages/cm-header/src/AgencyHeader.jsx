import React from 'react';
import {ArrowDownIcon, Icon} from '@cmds/icon';
import {ToggleActive} from '@cmds/toggle-active';
import {KeyControls} from '@cmds/key-controls';
import {ClickOutside} from '@cmds/click-outside';
import {SecondaryMenu} from './SecondaryMenu';
import {ACCOUNT_TYPES} from './CmHeader.constants';
import {Avatar} from './Avatar';
import {ClientMenu} from './ClientMenu';

const AgencyHeader = ({backgroundColor, email, name, logoUrl, clients, siteName}) => {
    return (
        <div className="c-site-header__agency-admin"
            style={{backgroundColor}}
        >
            <div className="l-container">
                <div className="l-grid l-grid--space-between l-grid--align-middle">
                    <nav className="l-grid__item"
                        role="navigation"
                    >
                        <ul className="c-nav-main"
                            id="main-nav"
                        >
                            <li>
                                <a className="c-site-logo"
                                    href="/admin/"
                                    rel="home"
                                >
                                    {logoUrl ? (
                                        <img
                                            alt={`${name} logo`}
                                            className="c-site-logo__image c-site-logo__image--agency "
                                            height="76"
                                            src={logoUrl}
                                            width="76"
                                        />
                                    ) : (
                                        <strong className="c-site-logo__site-name qa-site-header-site-name">{siteName}</strong>
                                    )}
                                </a>
                            </li>
                            <li>
                                <a className="c-nav-main__link  qa-nav-main-link-clients"
                                    href="/admin/"
                                    rel="home"
                                >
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
                                <ToggleActive>
                                    {({isActive, toggleActive}) => (
                                        <div
                                            className="c-drop-down-menu-container js-menu-button "
                                            data-list-url="/nav/clients/7C93EE981C13690401D45E799D1052F2D92B71C6D7AC0D2A"
                                        >
                                            <button
                                                aria-expanded="false"
                                                aria-haspopup="true"
                                                className="c-nav-main__link c-nav-main__link--client-name c-drop-down-menu__trigger"
                                                onClick={toggleActive}
                                            >
                                                <span className="c-nav-main__link__client-name  js-client-name">{name}</span>
                                                <span className="h-hide-visually">
                                                    Open the client list menu with the enter key and close it with the escape key; use the
                                                    up and down arrow keys to navigate.
                                                </span>
                                                <ArrowDownIcon className="c-user-name-avatar__arrow" />
                                            </button>
                                            {Boolean(isActive) && (
                                                <ClickOutside callback={toggleActive}
                                                    excludeIds={['menu-button']}
                                                >
                                                    <KeyControls
                                                        keyMap={{
                                                            esc: toggleActive,
                                                            escape: toggleActive,
                                                        }}
                                                    >
                                                        <ClientMenu clients={clients} />
                                                    </KeyControls>
                                                </ClickOutside>
                                            )}
                                        </div>
                                    )}
                                </ToggleActive>
                            </li>
                        </ul>
                    </nav>
                    <nav aria-label="My Account navigation"
                        className="l-grid__item"
                        role="navigation"
                    >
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
                                <ToggleActive>
                                    {({isActive, toggleActive}) => {
                                        return (
                                            <div className="c-drop-down-menu-container js-menu-button"
                                                id="agency-account-menu"
                                            >
                                                <button
                                                    aria-expanded="false"
                                                    aria-haspopup="true"
                                                    className="c-user-name-avatar c-drop-down-menu-container__trigger"
                                                    onClick={toggleActive}
                                                >
                                                    <Avatar email={email}
                                                        name={name}
                                                    />
                                                    <span className="h-hide-visually">
                                                        Open the sub menu with the enter key and close it with the escape key; use the up
                                                        and down arrow keys to navigate.
                                                    </span>
                                                    <ArrowDownIcon className="c-user-name-avatar__arrow" />
                                                </button>
                                                {isActive && (
                                                    <ClickOutside callback={toggleActive}
                                                        excludeIds={['agency-account-menu']}
                                                    >
                                                        <KeyControls
                                                            keyMap={{
                                                                esc: toggleActive,
                                                                escape: toggleActive,
                                                            }}
                                                        >
                                                            <div>
                                                                <SecondaryMenu accountType={ACCOUNT_TYPES.agency} />
                                                                <span aria-hidden="true"
                                                                    className="c-drop-down-menu__arrow"
                                                                >
                                                                    <Icon className="c-drop-down-menu__arrow-svg"
                                                                        viewBox="0 0 12 6"
                                                                    >
                                                                        <polygon points="6 0 12 6 0 6" />
                                                                    </Icon>
                                                                    <span className="c-drop-down-menu__arrow-svg-overlap" />
                                                                </span>
                                                            </div>
                                                        </KeyControls>
                                                    </ClickOutside>
                                                )}
                                            </div>
                                        );
                                    }}
                                </ToggleActive>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export {AgencyHeader};

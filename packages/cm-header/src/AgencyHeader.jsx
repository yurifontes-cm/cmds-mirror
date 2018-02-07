import React from 'react';
import {ArrowDownIcon, Icon} from '@cmds/icon';

const AgencyHeader = ({backgroundColor, email, name}) => {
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
                                    <img
                                        alt="Chris Wright design logo"
                                        className="c-site-logo__image c-site-logo__image--agency "
                                        height="76"
                                        src="https://img.createsend1.com/static/logos/t/DC04DFE4/apple-touch-icon-76x76075034.png"
                                        width="76"
                                    />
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
                                <div
                                    className="c-drop-down-menu-container js-menu-button "
                                    data-list-url="/nav/clients/7C93EE981C13690401D45E799D1052F2D92B71C6D7AC0D2A"
                                >
                                    <a
                                        aria-expanded="false"
                                        aria-haspopup="true"
                                        className="c-nav-main__link c-nav-main__link--client-name c-drop-down-menu__trigger js-menu-button-trigger"
                                        href="#menu-button-target-1"
                                    >
                                        <span className="c-nav-main__link__client-name  js-client-name">Chris Wright design</span>
                                        <span className="h-hide-visually">
                                            Open the client list menu with the enter key and close it with the escape key; use the up and
                                            down arrow keys to navigate.
                                        </span>
                                        <svg
                                            className="c-nav-main__link-drop-down-menu-arrow"
                                            height="4"
                                            height="100%"
                                            id="drop-down-trigger-arrow"
                                            viewBox="0 0 7 4"
                                            width="7"
                                            width="100%"
                                        >
                                            <polygon points="3.5,0 0,4 7,4" />
                                        </svg>
                                    </a>
                                    <div
                                        aria-hidden="true"
                                        className="c-drop-down-menu c-drop-down-menu-container__target js-menu-button-target"
                                        id="menu-button-target-1"
                                    >
                                        <ul className="c-drop-down-menu__list  js-menu-button-filter-results">
                                            <li className="c-drop-down-menu__list-item"
                                                role="presentation"
                                            >
                                                <a className="c-drop-down-menu__link"
                                                    href="/?ID=CF86D1F32FE8D7E9"
                                                    tabIndex="-1"
                                                >
                                                    ab
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item"
                                                role="presentation"
                                            >
                                                <a className="c-drop-down-menu__link"
                                                    href="/?ID=BA82556ED49ADE7D"
                                                    tabIndex="-1"
                                                >
                                                    awa
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item"
                                                role="presentation"
                                            >
                                                <a className="c-drop-down-menu__link is-active"
                                                    href="/?ID=900647BE60FD78D9"
                                                    tabIndex="-1"
                                                >
                                                    Chris Wright design
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item"
                                                role="presentation"
                                            >
                                                <a className="c-drop-down-menu__link"
                                                    href="/?ID=EC641DD2562EC5BF"
                                                    tabIndex="-1"
                                                >
                                                    testymctest
                                                </a>
                                            </li>
                                        </ul>
                                        <span aria-hidden="true"
                                            className="c-drop-down-menu__arrow"
                                        >
                                            <svg
                                                className="c-drop-down-menu__arrow-svg"
                                                height="100%"
                                                id="drop-down-trigger-arrow"
                                                viewBox="0 0 7 4"
                                                width="100%"
                                            >
                                                <polygon points="3.5,0 0,4 7,4" />
                                            </svg>
                                            <span className="c-drop-down-menu__arrow-svg-overlap" />
                                        </span>
                                    </div>
                                </div>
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
                                <div className="c-drop-down-menu-container js-menu-button">
                                    <a
                                        aria-expanded="false"
                                        aria-haspopup="true"
                                        className="c-user-name-avatar c-drop-down-menu-container__trigger js-menu-button-trigger"
                                        href="#menu-button-target-2"
                                    >
                                        <strong className="c-user-name-avatar__name">Chris</strong>
                                        <span className="c-user-name-avatar__avatar">
                                            <img
                                                alt="Chris"
                                                height="30"
                                                src="https://secure.gravatar.com/avatar/e2cd7d3c63eb7c8d90ba6788663ff1e2?d=https%3a%2f%2fimg.createsend.com%2fimg%2f_new-setup%2favatars%2favatar-30x30-2x.png&amp;s=60"
                                                width="30"
                                            />
                                        </span>
                                        <span className="h-hide-visually">
                                            Open the sub menu with the enter key and close it with the escape key; use the up and down arrow
                                            keys to navigate.
                                        </span>
                                        <ArrowDownIcon className="c-user-name-avatar__arrow" />
                                    </a>
                                    <div
                                        aria-hidden="true"
                                        className="c-drop-down-menu c-drop-down-menu--right js-menu-button-target"
                                        id="menu-button-target-2"
                                    >
                                        <ul>
                                            <li className="c-drop-down-menu__list-item">
                                                <a
                                                    className="c-drop-down-menu__link qa-drop-down-menu-list-link-settings-and-people"
                                                    href="/admin/account/"
                                                    tabIndex="-1"
                                                >
                                                    Account settings
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item">
                                                <a
                                                    className="c-drop-down-menu__link qa-drop-down-menu-list-link-billing"
                                                    href="/admin/billing/"
                                                    tabIndex="-1"
                                                >
                                                    Billing
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item c-drop-down-menu__divider">
                                                <a
                                                    className="c-drop-down-menu__link qa-drop-down-menu-list-link-customize"
                                                    href="/admin/customize/"
                                                    tabIndex="-1"
                                                >
                                                    Customize
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item c-drop-down-menu__divider">
                                                <a
                                                    className="c-drop-down-menu__link qa-drop-down-menu-list-link-clients"
                                                    href="/admin/"
                                                    rel="home"
                                                    tabIndex="-1"
                                                >
                                                    Manage clients
                                                </a>
                                            </li>

                                            <li className="c-drop-down-menu__list-item">
                                                <a
                                                    className="c-drop-down-menu__link qa-drop-down-menu-list-link-help"
                                                    href="/help-doc/campus-home"
                                                    rel="noopener"
                                                    tabIndex="-1"
                                                    target="_blank"
                                                >
                                                    Help
                                                </a>
                                            </li>
                                            <li className="c-drop-down-menu__list-item">
                                                <a
                                                    className="c-drop-down-menu__link qa-drop-down-menu-list-link-logout"
                                                    href="/logout.aspx"
                                                    tabIndex="-1"
                                                >
                                                    Log out
                                                </a>
                                            </li>
                                        </ul>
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
                                </div>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export {AgencyHeader};

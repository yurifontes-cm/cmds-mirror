import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ReactKeyControls} from '@cm-utils/react-key-controls';
import {ArrowDownIcon} from '@cmds/icon';
import {AgencyLogo} from './AgencyLogo';
import {AgencyClientMenu} from './AgencyClientMenu';
import {BreadCrumbArrowIcon} from './BreadCrumbArrowIcon';
import {I18N} from '../CmHeader.constants';
import {GENERAL_LINKS} from '../CMHeader.links';

class AgencyClientNavigation extends PureComponent {
    render() {
        const {logoUrl, siteName, clients, clientName, clientId} = this.props;
        const isOnlyClient = clients.length === 1;

        return (
            <ul className="c-nav-main"
                id="main-nav">
                <li>
                    <AgencyLogo logoUrl={logoUrl}
                        name={name}
                        siteName={siteName} />
                </li>
                <li>
                    <a className="c-nav-main__link  qa-nav-main-link-clients"
                        href={GENERAL_LINKS.ADMIN}
                        rel="home">
                        <span>Clients</span>
                        <BreadCrumbArrowIcon />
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
                                        'qa-client-drop-down': true,
                                        'is-visible': !activeKey.default,
                                    })}
                                    disabled={isOnlyClient}
                                    onClick={toggleActive()}
                                >
                                    <span className="c-nav-main__link__client-name js-client-name">{clientName}</span>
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
                                            <AgencyClientMenu clientId={clientId}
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
    }
}

export {AgencyClientNavigation};

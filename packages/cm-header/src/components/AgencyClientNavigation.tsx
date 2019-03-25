import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ReactKeyControls} from '@cm-utils/react-key-controls';
import {ArrowDownIcon} from '@cmds/icon';
import {AgencyLogo} from './AgencyLogo';
import {AgencyClientMenu} from './AgencyClientMenu';
import {BreadCrumbArrowIcon} from './BreadCrumbArrowIcon';
import {GENERAL_LINKS} from '../CmHeader.paths';
import {Client} from '../CmHeader.types';
import './agency-client-navigation.scss';

interface Props {
    logoUrl: string;
    siteName: string;
    clients: Client[];
    clientName: string;
    clientId: string;
}

class AgencyClientNavigation extends PureComponent<Props> {
    render() {
        const {logoUrl, siteName, clients, clientName, clientId} = this.props;
        const isOnlyClient = clients.length === 1 || clients.length === 0;

        return (
            <ul className="cmds-header__agency-client-navigation" id="main-nav">
                <li>
                    <AgencyLogo logoUrl={logoUrl} siteName={siteName} />
                </li>
                <li>
                    <a className="cmds-header__agency-link  qa-nav-main-link-clients" href={GENERAL_LINKS.ADMIN} rel="home">
                        <span>Clients</span>
                        <BreadCrumbArrowIcon />
                    </a>
                </li>

                <li>
                    <ReactToggleActive>
                        {({activeKey, toggleActive}) => (
                            <div className="cmds-header__drop-down-menu-container" id="client-list-menu">
                                <button
                                    aria-expanded="false"
                                    aria-haspopup="true"
                                    className={classNames({
                                        'cmds-header__agency-link': true,
                                        'c-nav-main__link--client-name': true,
                                        'c-drop-down-menu__trigger': true,
                                        'qa-client-drop-down': true,
                                        'is-visible': !activeKey.default
                                    })}
                                    disabled={isOnlyClient}
                                    onClick={toggleActive()}
                                >
                                    <span className="c-nav-main__link__client-name js-client-name">{clientName}</span>
                                    <span className="h-hide-visually">
                                        Open the sub menu with the enter key and close it with the escape key; use the up and down arrow
                                        keys to navigate.
                                    </span>
                                    {!isOnlyClient && <ArrowDownIcon className="c-nav-main__link-drop-down-menu-arrow" />}
                                </button>
                                {!activeKey.default && Boolean(clients) && (
                                    <ReactClickOutside
                                        callback={toggleActive()}
                                        id="agency-client-navigation"
                                        excludeIds={['client-list-menu']}
                                    >
                                        <ReactKeyControls
                                            keyMap={{
                                                esc: toggleActive(),
                                                escape: toggleActive()
                                            }}
                                        >
                                            <AgencyClientMenu clientId={clientId} clients={clients} />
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

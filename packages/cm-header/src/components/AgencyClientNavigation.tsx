import React, {PureComponent, useState} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ArrowDownIcon} from './ArrowDownIcon';
import {AgencyLogo} from './AgencyLogo';
import {AgencyClientMenu} from './AgencyClientMenu';
import {BreadCrumbArrowIcon} from './BreadCrumbArrowIcon';
import {GENERAL_LINKS} from '../CmHeader.paths';
import {Client} from '../CmHeader.types';
import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {focusNextElementInList, focusPreviousElementInList, focusFirstElement} from '../CmHeaderUtils';
import './agency-client-navigation.scss';

configure({
    ignoreTags: [],
});

interface AgencyClientNavigationProps {
    logoUrl: string;
    siteName: string;
    clients: Client[];
    clientName: string;
    clientId: string;
}

interface AgencyClientNavigationState {
    isActive: boolean;
    searchFilter?: string;
}

class AgencyClientNavigation extends PureComponent<AgencyClientNavigationProps, AgencyClientNavigationState> {

    menuPanel: any;
    trigger: any;

    constructor(props: AgencyClientNavigationProps) {
        super(props);
        this.state = {
            isActive: false,
            searchFilter: undefined,
        }

        this.menuPanel = React.createRef();
        this.trigger = React.createRef();
    }

    handleFilter = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        this.setState(() => ({searchFilter: value}));
    };

    closeMenu = () => {
        this.setState({
            isActive: false,
        }, () => {
            const {current} = this.trigger;

            current.focus();
        });
    };

    toggleMenu = () => {
        this.setState((currentState) => {
            const {isActive} = currentState;

            return {
                isActive: !isActive,
            }
        })
    }

    downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current;

        focusNextElementInList(menu);

    }

    enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        this.setState((currentState) => {

            const {isActive} = currentState;

            return {
                isActive: !isActive,
            }
        }, () => {
            const menu = this.menuPanel.current;

            focusFirstElement(menu);

        });

    }

    upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current;

        focusPreviousElementInList(menu);

    }

    render() {
        const {logoUrl, siteName, clients, clientName, clientId} = this.props;
        const {isActive, searchFilter} = this.state;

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
                <div className="cmds-header__drop-down-menu-container" id="client-list-menu">
                    <HotKeys
                        keyMap={{
                        OPEN: ['ArrowDown','Space','Enter'],
                    }} handlers={{
                        OPEN: this.enterMenu,
                    }}>
                    <button
                        ref={this.trigger}
                        aria-expanded="false"
                        aria-haspopup="true"
                        className={classNames({
                            'cmds-header__agency-link': true,
                            'cmds-header__client-name': true,
                            'qa-client-drop-down': true,
                            'is-visible': isActive,
                        })}
                        disabled={isOnlyClient}
                        onClick={this.toggleMenu}
                    >
                        <span className="c-nav-main__link__client-name js-client-name">{clientName}</span>
                        <span className="h-hide-visually">
                            Open the sub menu with the enter key and close it with the escape key; use the up and down arrow keys to
                            navigate.
                        </span>
                        {!isOnlyClient && <ArrowDownIcon className="cmds-header__drop-down-arrow" />}
                    </button>
                    </HotKeys>
                    {isActive && Boolean(clients) && (
                        <ReactClickOutside
                            callback={this.closeMenu}
                            id="agency-client-navigation"
                            excludeIds={['client-list-menu']}
                        >
                            <HotKeys
                                keyMap={{
                                DOWN: ['ArrowDown'],
                                UP: ['ArrowUp'],
                                CLOSE: ['tab', 'Escape', 'shift+tab'],
                                }} handlers={{
                                    CLOSE: this.closeMenu,
                                    DOWN: this.downMenu,
                                    UP: this.upMenu,
                                }}>
                                <AgencyClientMenu handleFilter={this.handleFilter} id="clients" searchFilter={searchFilter} clientId={clientId} clients={clients} ref={this.menuPanel} />
                            </HotKeys>
                        </ReactClickOutside>
                    )}
                </div>
            </li>
        </ul>
        )
    }
}

export {AgencyClientNavigation};

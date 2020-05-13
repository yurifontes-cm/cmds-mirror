import React, {PureComponent, useEffect, useState, useRef, useContext} from 'react';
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
import { ActiveLayerContext } from '../ActiveLayerContext';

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

const AgencyClientNavigation = ({logoUrl, siteName, clients, clientName, clientId}: AgencyClientNavigationProps) => {

    const [isActive, setActive] = useState(false);
    const [searchFilter, setSearchFilter] = useState('');

    const {setHeaderLayerActive, setHeaderLayerInactive} = useContext(ActiveLayerContext);

    const menuPanel = useRef(null);
    const trigger = useRef(null);

    useEffect(() => {
        // if it switches from close, focus the trigger

        if (isActive === false) {
            // const {current} = trigger;

            // current.focus();
        }
    }, [isActive]);

    const closeMenu = () => {
        setActive(false);
        setSearchFilter('');
        setHeaderLayerInactive();
    };

    const toggleMenu = () => {

        if (isActive) {
            setHeaderLayerInactive();
        } else {
            setHeaderLayerActive();
        }
        setActive(!isActive);
    }

    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        // focusNextElementInList(menu!);
    }

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setActive(true);
        setHeaderLayerActive();

        const menu = menuPanel.current;

        // focusFirstElement(menu!);

    }

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        // focusPreviousElementInList(menu!);

    }

    const handleFilter = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        setSearchFilter(value);
    };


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
                        OPEN: enterMenu,
                    }}>
                    <button
                        ref={trigger}
                        aria-expanded="false"
                        aria-haspopup="true"
                        className={classNames({
                            'cmds-header__agency-link': true,
                            'cmds-header__client-name': true,
                            'qa-client-drop-down': true,
                            'is-visible': isActive,
                        })}
                        disabled={isOnlyClient}
                        onClick={toggleMenu}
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
                            callback={closeMenu}
                            id="agency-client-navigation"
                            excludeIds={['client-list-menu']}
                        >
                            <HotKeys
                                keyMap={{
                                DOWN: ['ArrowDown'],
                                UP: ['ArrowUp'],
                                CLOSE: ['tab', 'Escape', 'shift+tab'],
                                }} handlers={{
                                    CLOSE: closeMenu,
                                    DOWN: downMenu,
                                    UP: upMenu,
                                }}>
                                <AgencyClientMenu handleFilter={handleFilter} id="clients" searchFilter={searchFilter} clientId={clientId} clients={clients} ref={menuPanel} />
                            </HotKeys>
                        </ReactClickOutside>
                    )}
                </div>
            </li>
        </ul>
        );

}

export {AgencyClientNavigation};

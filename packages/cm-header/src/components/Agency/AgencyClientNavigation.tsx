import React, {useEffect, useState, useRef, useContext} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {CaretIcon} from '../Icons/CaretIcon';
import {AgencyLogo} from './AgencyLogo';
import {AgencyClientMenu} from './AgencyClientMenu';
import {BreadCrumbArrowIcon} from '../Icons/BreadCrumbArrowIcon';
import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {focusNextElementInList, focusPreviousElementInList, focusFirstElement} from '../../CmHeaderUtils';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {ScreenReaderText} from '../ScreenReaderText';

import './AgencyClientNavigation.scss';

configure({
    ignoreTags: [],
});

const AgencyClientNavigation = () => {
    const {logoUrl, siteName, clients, clientName, clientId, permissions} = useContext(HeaderUserDataContext);

    const [isActive, setActive] = useState(false);
    const [searchFilter, setSearchFilter] = useState('');

    const {admin, agencyoverview} = permissions as any;

    const isOnlyClient = clients!.length === 1 || clients!.length === 0;

    const shouldShowClientSwitcher = admin || clients!.length > 1;

    const {setHeaderLayer} = useContext(ActiveLayerContext);

    const menuPanel = useRef(null);
    const trigger = useRef(null);

    useEffect(() => {
        if (shouldShowClientSwitcher) {
            setHeaderLayer(isActive);
            // if it switches from close, focus the trigger

            if (isActive === false) {
                const target = trigger!.current!;

                (target as HTMLElement).focus();
            }
        }
    }, [isActive]);

    const closeMenu = () => {
        setActive(false);
        setSearchFilter('');
    };

    const toggleMenu = () => {
        setActive(!isActive);
    };

    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        focusNextElementInList(menu!);
    };

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setActive(true);

        const menu = menuPanel.current;

        focusFirstElement(menu!);
    };

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        focusPreviousElementInList(menu!);
    };

    const handleFilter = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        setSearchFilter(value);
    };

    return (
        <ul className="cmds-agency-client-navigation" id="main-nav">
            <li>
                <AgencyLogo logoUrl={logoUrl} siteName={siteName} />
            </li>
            {shouldShowClientSwitcher && (
                <React.Fragment>
                    <li className="cmds-agency-client-navigation__large-screen">
                        <a
                            className="cmds-agency-client-navigation__agency-link  qa-nav-main-link-clients"
                            href={agencyoverview ? '/admin/manage-clients/' : '/admin/clients/'}
                            rel={agencyoverview ? undefined : 'home'}>
                            <span>Clients</span>
                            <BreadCrumbArrowIcon />
                        </a>
                    </li>
                    <li className="cmds-agency-client-navigation__large-screen">
                        <div className="cmds-agency-client-navigation__drop-down-menu-container" id="client-list-menu">
                            <HotKeys
                                keyMap={{
                                    OPEN: ['ArrowDown', 'Space', 'Enter'],
                                }}
                                handlers={{
                                    OPEN: enterMenu,
                                }}>
                                <button
                                    ref={trigger}
                                    aria-expanded="false"
                                    aria-haspopup="true"
                                    className={classNames({
                                        'cmds-agency-client-navigation__agency-link': true,
                                        'cmds-agency-client-navigation__client-name': true,
                                        'qa-client-drop-down': true,
                                        'is-visible': isActive,
                                    })}
                                    disabled={isOnlyClient}
                                    onClick={toggleMenu}>
                                    <span className="c-nav-main__link__client-name js-client-name qa-nav-selected-client">
                                        {clientName}
                                    </span>
                                    <ScreenReaderText
                                        text="Open the sub menu with the enter key and close it with the escape key; use the up and down arrow keys to
                            navigate."
                                    />
                                    {!isOnlyClient && <CaretIcon className="cmds-drop-down-menu__arrow" />}
                                </button>
                            </HotKeys>
                            {isActive && Boolean(clients) && (
                                <ReactClickOutside
                                    callback={closeMenu}
                                    id="agency-client-navigation"
                                    excludeIds={['client-list-menu']}>
                                    <HotKeys
                                        keyMap={{
                                            DOWN: ['ArrowDown'],
                                            UP: ['ArrowUp'],
                                            CLOSE: ['tab', 'Escape', 'shift+tab'],
                                        }}
                                        handlers={{
                                            CLOSE: closeMenu,
                                            DOWN: downMenu,
                                            UP: upMenu,
                                        }}>
                                        <AgencyClientMenu
                                            handleFilter={handleFilter}
                                            id="clients"
                                            searchFilter={searchFilter}
                                            clientId={clientId!}
                                            clients={clients!}
                                            ref={menuPanel}
                                        />
                                    </HotKeys>
                                </ReactClickOutside>
                            )}
                        </div>
                    </li>
                </React.Fragment>
            )}
        </ul>
    );
};

export {AgencyClientNavigation};

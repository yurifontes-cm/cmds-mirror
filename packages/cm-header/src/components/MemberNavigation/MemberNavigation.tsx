import React, {useRef, useState, useEffect, useContext, useLayoutEffect} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {AvatarMenuButton} from '../AvatarMenuButton';
import {NotificationInbox} from '../Notifications';
import {MemberMenu} from './MemberMenu';
import {ACCOUNT_TYPES} from '../../CmHeader.constants';
import {Pill} from '../Pill/Pill';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {
    focusFirstLetterElement,
    focusNextElementInList,
    focusPreviousElementInList,
    focusFirstElement,
} from '../../CmHeaderUtils';
import {usePrevious} from '@cm-utils/use-previous';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import {HeaderUserDataContext} from '../../HeaderUserDataContext';
import {Permissions} from '../../CmHeader.types';
import {NotificationsContext} from '../Notifications/NotificationsContext';
import {memberNavigationLinks} from '../../CmHeader.paths';

import './MemberNavigation.scss';
import {Button} from '@cmds/button';
import {CloseIcon} from '@cmds/icon';
import classNames from 'classnames';

const MEMBER_MENU_ID = {
    [ACCOUNT_TYPES.direct]: 'menu-button',
    [ACCOUNT_TYPES.agency]: 'agency-account-menu',
};

const MemberNavigation = () => {
    const {notifications, notificationsActions} = useContext(NotificationsContext);
    const {setHeaderLayer} = useContext(ActiveLayerContext);
    const {clientId, permissions, billingPlanSelected, billingPlanSource, accountType} = useContext(
        HeaderUserDataContext
    );

    const links = memberNavigationLinks(clientId!).filter(
        ({accountType: itemAccountType, permissions: linkPermissions, exclusions}) => {
            const isSameLinkType = !itemAccountType || itemAccountType === accountType;

            const hasAccess =
                permissions!.admin ||
                linkPermissions.every((permission) => {
                    return permissions![permission] as boolean;
                });

            const isExcluded = exclusions.some((exclusion) => {
                return permissions![exclusion] as boolean;
            });

            return isSameLinkType && hasAccess && !isExcluded;
        }
    );

    const menuPanel = useRef(null);
    const trigger = useRef(null);

    const [isActive, setActive] = useState(false);

    const prevActive = usePrevious(isActive);

    useEffect(() => {
        setHeaderLayer(isActive);
        // if it's going to false, set focus to the trigger
        if (isActive === false && prevActive === true) {
            const target = trigger!.current!;

            (target as HTMLElement).focus();
        }
    }, [isActive]);

    const collapsedMenu = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        function handleClassList() {
            setTimeout(() => {
                if (collapsedMenu.current !== null) {
                    collapsedMenu.current.classList.add('is-menu-active');
                }
            }, 100);
        }

        if (isActive) {
            handleClassList();
        }
    }, [isActive]);

    const toggleActive = (event: any) => {
        setActive(!isActive);
    };

    const seekItem = (event: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current!;
        const {key} = event;

        focusFirstLetterElement(menu, key);
    };

    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current!;

        focusNextElementInList(menu);
    };

    /**
     * Necessary to stop the menu losing focus if space is pressed while the menu is focused
     */
    const preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    };

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setActive(true);

        const menu = menuPanel.current!;

        focusFirstElement(menu!);
    };

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        focusPreviousElementInList(menu!);
    };

    return (
        <nav aria-label="My Account navigation">
            <ul className="cmds-header__member-navigation">
                {!billingPlanSelected && accountType === ACCOUNT_TYPES.direct && (
                    <li>
                        <Pill link={`/account/billing/plan?s=${billingPlanSource}`} text="View Plans" />
                    </li>
                )}
                <li>
                    <a
                        className="cmds-header__member-link qa-drop-down-menu-list-link-help"
                        href="/help-doc/campus-home"
                        rel="noopener"
                        target="_blank">
                        Help
                    </a>
                </li>
                {(permissions as Permissions).notificationcenter && (
                    <li>
                        <NotificationInbox actions={notificationsActions} notifications={notifications} />
                    </li>
                )}
                <li>
                    <div className="cmds-header__drop-down-menu-container" id={MEMBER_MENU_ID[accountType!]}>
                        <HotKeys keyMap={{OPEN: ['ArrowDown', 'Enter', 'Space']}} handlers={{OPEN: enterMenu}}>
                            <AvatarMenuButton isActive={isActive} ref={trigger} onClick={toggleActive} />
                        </HotKeys>

                        {isActive && (
                            <React.Fragment>
                                <div className="c-large-screen-member-menu-wrapper">
                                    <ReactClickOutside
                                        id="member-navigation"
                                        callback={toggleActive}
                                        excludeIds={[MEMBER_MENU_ID[accountType!]]}>
                                        <HotKeys
                                            handlers={
                                                {
                                                    CLOSE: toggleActive,
                                                    UP: upMenu,
                                                    DOWN: downMenu,
                                                    SEEK: seekItem,
                                                    SPACE: preventScroll,
                                                } as {[key: string]: (event?: KeyboardEvent) => void}
                                            }
                                            keyMap={{
                                                CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                                                SPACE: ['Space'],
                                                DOWN: ['ArrowDown'],
                                                UP: ['ArrowUp'],
                                                SEEK: [
                                                    'a',
                                                    'b',
                                                    'c',
                                                    'd',
                                                    'e',
                                                    'f',
                                                    'g',
                                                    'h',
                                                    'i',
                                                    'j',
                                                    'k',
                                                    'l',
                                                    'm',
                                                    'n',
                                                    'o',
                                                    'p',
                                                    'q',
                                                    'r',
                                                    's',
                                                    't',
                                                    'u',
                                                    'v',
                                                    'w',
                                                    'x',
                                                    'y',
                                                    'z',
                                                ],
                                            }}>
                                            <div ref={menuPanel}>
                                                <MemberMenu links={links} />
                                            </div>
                                        </HotKeys>
                                    </ReactClickOutside>
                                </div>
                                <div className="c-small-screen-member-menu-wrapper">
                                    <ReactClickOutside
                                        id="member-navigation"
                                        callback={toggleActive}
                                        excludeIds={[MEMBER_MENU_ID[accountType!]]}>
                                        <div ref={collapsedMenu} className="cmds-takeover-member-menu__content">
                                            <ul>
                                                {links.map(({name, link, id, qaOverride}: any) => (
                                                    <li key={`collapsed-site-navigation-${id}`}>
                                                        <a
                                                            className={classNames({
                                                                'cmds-takeover-member-menu__link': true,
                                                                [`qa-collapsed-nav-main-link-${qaOverride ??
                                                                    name}`]: true,
                                                                'is-active': false,
                                                            })}
                                                            href={link}
                                                            title={name}>
                                                            <span>{name}</span>
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="cmds-takeover-member-menu__close-button">
                                                <Button
                                                    id="close-nav"
                                                    isIconOnly={true}
                                                    onClick={() => setActive(false)}>
                                                    <CloseIcon size="base" />
                                                </Button>
                                            </div>
                                        </div>
                                    </ReactClickOutside>
                                </div>
                            </React.Fragment>
                        )}
                    </div>
                </li>
            </ul>
        </nav>
    );
};

export {MemberNavigation};

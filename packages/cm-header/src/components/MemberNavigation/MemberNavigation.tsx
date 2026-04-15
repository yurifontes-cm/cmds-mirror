import React, {useRef, useState, useEffect, useContext} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {AvatarMenuButton} from '../AvatarMenuButton';
import {NotificationInbox} from '../Notifications';
import {MemberMenu} from './MemberMenu';
import {ACCOUNT_TYPES} from '../../CmHeader.constants';
import {Pill} from '../Pill/Pill';
import {HotKeys} from 'react-hotkeys';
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
import {MemberNavigationLink, memberNavigationLinks} from '../../CmHeader.paths';
import {CollapsedMenuList} from '../CollapsedMenu';
import {CollapsedViewPlans} from '../CollapsedViewPlans';
import {QuickMenuSearchButton} from '../QuickMenu/QuickMenuSearchButton';
import {EmittedEvents} from '../../CmHeader.types';

import './MemberNavigation.scss';

const MEMBER_MENU_ID = {
    [ACCOUNT_TYPES.direct]: 'menu-button',
    [ACCOUNT_TYPES.agency]: 'agency-account-menu',
};

const getMemberLinks = (
    clientId: string,
    permissions: Permissions,
    onEventEmitted: (eventName: EmittedEvents) => void,
    accountType?: string
): MemberNavigationLink[] => {
    return memberNavigationLinks(clientId!, permissions!, onEventEmitted).filter(
        ({accountType: itemAccountType, permissions: linkPermissions, exclusions, isFeatureFlagged}) => {
            const isSameLinkType = !itemAccountType || itemAccountType === accountType;

            const hasAccess =
                (!isFeatureFlagged && permissions.admin) ||
                linkPermissions.every((permission) => {
                    return permissions[permission] as boolean;
                });

            const isExcluded = exclusions.some((exclusion) => {
                return permissions![exclusion] as boolean;
            });

            return isSameLinkType && hasAccess && !isExcluded;
        }
    );
};

const getNormalizedAccountType = (accountType: string) => {
    return accountType !== 'Direct' ? 'Agency' : 'Direct';
};

interface MemberNavigation {
    customSlot?: React.ReactNode;
    onEventEmitted: (eventName: EmittedEvents) => void;
}

const MemberNavigation = ({customSlot, onEventEmitted}: MemberNavigation) => {
    const {notifications, notificationsActions} = useContext(NotificationsContext);
    const {setHeaderLayer} = useContext(ActiveLayerContext);
    const {permissions, billingPlanSelected, billingPlanSource, accountType, clientId, siteName} = useContext(
        HeaderUserDataContext
    );

    const normalizedAccountType = getNormalizedAccountType(accountType!);

    const links = getMemberLinks(clientId!, permissions!, onEventEmitted, normalizedAccountType);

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

    const toggleActive = () => {
        setActive(!isActive);
    };

    const closeMenu = () => {
        setActive(false);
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

    const isDirect = accountType === ACCOUNT_TYPES.direct;

    const hasSearchAccess = (permissions as Permissions).search;

    return (
        <nav aria-label="My Account navigation">
            <ul className="cmds-member-navigation">
                {!billingPlanSelected && isDirect && (
                    <li className="cmds-member-navigation__large-screen-wrapper">
                        <Pill link={`/account/billing/plan?s=${billingPlanSource}`} text="View Plans" />
                    </li>
                )}

                {(permissions as Permissions).notificationcenter && (
                    <li>
                        <NotificationInbox actions={notificationsActions} notifications={notifications} />
                    </li>
                )}
                {hasSearchAccess && (
                    <li>
                        <QuickMenuSearchButton onEmitEvent={onEventEmitted} isDirect={isDirect} />
                    </li>
                )}
                {customSlot ? <li className="cmds-member-navigation__custom-slot">{customSlot}</li> : null}
                <li>
                    <div className="cmds-member-navigation__drop-down-menu-container" id={MEMBER_MENU_ID[accountType!]}>
                        <HotKeys
                            keyMap={{OPEN: ['ArrowDown', 'Enter', 'Space'], CLOSE: ['Tab', 'Shift+Tab', 'Escape']}}
                            handlers={{OPEN: enterMenu, CLOSE: closeMenu}}>
                            <AvatarMenuButton isActive={isActive} ref={trigger} onClick={toggleActive} />
                        </HotKeys>

                        {isActive && (
                            <React.Fragment>
                                <div className="cmds-member-navigation__large-screen-wrapper">
                                    <ReactClickOutside
                                        id="member-navigation"
                                        callback={closeMenu}
                                        excludeIds={[MEMBER_MENU_ID[accountType!]]}>
                                        <HotKeys
                                            handlers={
                                                {
                                                    CLOSE: closeMenu,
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
                                                <MemberMenu
                                                    onEventEmitted={onEventEmitted}
                                                    onClickMenu={closeMenu}
                                                    links={links}
                                                />
                                            </div>
                                        </HotKeys>
                                    </ReactClickOutside>{' '}
                                </div>
                                <div className="cmds-member-navigation__small-screen-wrapper">
                                    <ReactClickOutside
                                        id="member-navigation"
                                        callback={toggleActive}
                                        excludeIds={[MEMBER_MENU_ID[accountType!]]}>
                                        <CollapsedMenuList
                                            title={isDirect ? undefined : siteName}
                                            links={links}
                                            onClose={() => setActive(false)}
                                            bannerSlot={
                                                !billingPlanSelected && isDirect ? (
                                                    <CollapsedViewPlans
                                                        link={`/account/billing/plan?s=${billingPlanSource}`}
                                                    />
                                                ) : (
                                                    undefined
                                                )
                                            }
                                        />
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

export {MemberNavigation, getMemberLinks};

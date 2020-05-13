import React, {PureComponent, useRef, useState, useEffect, useContext} from 'react';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {AvatarMenu} from './AvatarMenu';
import {NotificationInbox} from './NotificationInbox';
import {MemberMenu} from './MemberMenu';
import {I18N, ACCOUNT_TYPES} from '../CmHeader.constants';
import {Pill} from './Pill';
import {GENERAL_LINKS} from '../CmHeader.paths';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {focusFirstLetterElement, focusNextElementInList, focusPreviousElementInList, focusFirstElement} from '../CmHeaderUtils';
import {usePrevious} from '@cm-utils/use-previous';
import {ActiveLayerContext} from '../ActiveLayerContext';

import {ActivePage, AccountType, Permissions, Notification, NotificationInboxActions} from '../CmHeader.types';

import './member-navigation.scss';

const MEMBER_MENU_ID = {
    [ACCOUNT_TYPES.direct]: 'menu-button',
    [ACCOUNT_TYPES.agency]: 'agency-account-menu',
};

interface MenuNavigationProps {
    active: ActivePage;
    accountType: AccountType;
    actions: NotificationInboxActions;
    billingPlanSelected?: boolean;
    billingPlanSource?: string;
    email: string;
    name: string;
    notifications: Notification[];
    permissions: Permissions;
}

const MemberNavigation = ({
    active,
    accountType,
    actions,
    billingPlanSelected,
    billingPlanSource,
    email,
    name,
    notifications,
    permissions}: MenuNavigationProps) => {

        const {setHeaderLayerActive, setHeaderLayerInactive, setHeaderLayer} = useContext(ActiveLayerContext);

        const menuPanel = useRef(null);
        const trigger = useRef(null);

        const [isActive, setActive] = useState(false);

        const prevActive = usePrevious(isActive);

        useEffect(() => {

            setHeaderLayer(isActive);
            // if it's going to false, set focus to the trigger
            if (isActive === false && prevActive === true) {

                const {current} = trigger;

                current.focus();

            }
        }, [isActive]);

        const toggleActive = (event: any) => {
            setActive(!isActive);
        }

        const seekItem = (event: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current
        const {key} = event;

        focusFirstLetterElement(menu, key);

    }


    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current

        focusNextElementInList(menu);

    }

    /**
     * Necessary to stop the menu losing focus if space is pressed while the menu is focused
     */
    const preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    }

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setActive(true);

        // const menu = this.menuPanel.current;

        //  focusFirstElement(menu);


    }

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        focusPreviousElementInList(menu);
    }

    return (<ul className="cmds-header__member-navigation">
                {!billingPlanSelected && accountType === ACCOUNT_TYPES.direct && (
                    <li>
                        <Pill link={`${GENERAL_LINKS.BILLING_PLAN}${billingPlanSource}`} text={I18N.UPGRADE} />
                    </li>
                )}
                <li>
                    <a
                        className={classNames({
                            'cmds-header__member-link': true,
                            'qa-drop-down-menu-list-link-help': true,
                        })}
                        href={GENERAL_LINKS.HELP}
                        rel="noopener"
                        target="_blank">
                        {I18N.HELP}
                    </a>
                </li>
                {permissions.notificationcenter && (
                    <li>
                        <NotificationInbox actions={actions} notifications={notifications} />
                    </li>
                )}
                <li>
                    <div className="cmds-header__drop-down-menu-container" id={MEMBER_MENU_ID[accountType]}>
                        <HotKeys keyMap={{OPEN: ['ArrowDown', 'Enter', 'Space']}} handlers={{OPEN: enterMenu}}>
                            <AvatarMenu
                                accountType={accountType}
                                email={email}
                                isActive={isActive}
                                name={name}
                                ref={trigger}
                                onClick={toggleActive}
                            />
                        </HotKeys>

                        {isActive && (
                            <ReactClickOutside
                                id="member-navigation"
                                callback={toggleActive}
                                excludeIds={[MEMBER_MENU_ID[accountType]]}>
                                    <HotKeys
                                        handlers={{
                                            CLOSE: toggleActive,
                                            UP: upMenu,
                                            DOWN: downMenu,
                                            SEEK: seekItem,
                                            SPACE: preventScroll,
                                        } as {[key: string]: (event?: KeyboardEvent) => void}} keyMap={{
                                        CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                                        SPACE: ['Space'],
                                        DOWN: ['ArrowDown'],
                                        UP: ['ArrowUp'],
                                        SEEK: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
                                        }}>
                                    <div ref={menuPanel}>
                                        <MemberMenu
                                            accountType={accountType}
                                            active={active}
                                            permissions={permissions}
                                        />
                                    </div>
                                </HotKeys>
                            </ReactClickOutside>
                        )}
                    </div>
                </li>
            </ul>
        );
}

export {MemberNavigation};

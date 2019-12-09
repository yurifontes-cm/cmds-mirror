import React, {PureComponent} from 'react';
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

interface MenuNavigationState {
    isActive: boolean;
}

class MemberNavigation extends PureComponent<MenuNavigationProps, MenuNavigationState> {

    menuPanel: any;
    trigger: any;

    constructor(props: MenuNavigationProps) {
        super(props);

        this.state = {
            isActive: false,
        }

        this.menuPanel = React.createRef();
        this.trigger = React.createRef();
    }

    componentDidUpdate(prevProps: MenuNavigationProps, prevState: MenuNavigationState) {

        const {isActive: prevActive} = prevState;
        const {isActive} = this.state;

        // if it's going to false, set focus to the trigger
        if (isActive === false && prevActive === true) {
            const {trigger} = this;

            const {current} = trigger;

            current.focus();

        }

    }

    toggleActive = (event: any) => {
        this.setState((currentState) => {

            const {isActive} = currentState;

            return {
                isActive: !isActive,
            }
        });
    }

    /**
     * Moves focus to the next menu item with a label that starts with the typed character if such an menu item exists.
     * Otherwise, focus does not move.
     */
    seekItem = (event: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current
        const {key} = event;

        focusFirstLetterElement(menu, key);

    }


    downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current

        focusNextElementInList(menu);


    }

    /**
     * Necessary to stop the menu losing focus if space is pressed while the menu is focused
     */
    preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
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
        const {
            active,
            accountType,
            actions,
            billingPlanSelected,
            billingPlanSource,
            email,
            name,
            notifications,
            permissions,
        } = this.props;

        const {isActive} = this.state;


        return (
            <ul className="cmds-header__member-navigation">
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
                        <HotKeys keyMap={{OPEN: ['ArrowDown', 'Enter', 'Space']}} handlers={{OPEN: this.enterMenu}}>
                            <AvatarMenu
                                accountType={accountType}
                                email={email}
                                isActive={isActive}
                                name={name}
                                ref={this.trigger}
                                onClick={this.toggleActive}
                            />
                        </HotKeys>

                        {isActive && (
                            <ReactClickOutside
                                id="member-navigation"
                                callback={this.toggleActive}
                                excludeIds={[MEMBER_MENU_ID[accountType]]}>
                                    <HotKeys
                                        handlers={{
                                            CLOSE: this.toggleActive,
                                            UP: this.upMenu,
                                            DOWN: this.downMenu,
                                            SEEK: this.seekItem,
                                            SPACE: this.preventScroll,
                                        } as {[key: string]: (event?: KeyboardEvent) => void}} keyMap={{
                                        CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                                        SPACE: ['Space'],
                                        DOWN: ['ArrowDown'],
                                        UP: ['ArrowUp'],
                                        SEEK: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
                                        }}>
                                    <div ref={this.menuPanel}>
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
}

export {MemberNavigation};

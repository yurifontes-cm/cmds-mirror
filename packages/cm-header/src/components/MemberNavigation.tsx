import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {AvatarMenu} from './AvatarMenu';
import {NotificationInbox} from './NotificationInbox';
import {MemberMenu} from './MemberMenu';
import {I18N, ACCOUNT_TYPES} from '../CmHeader.constants';
import {Pill} from './Pill';
import {GENERAL_LINKS} from '../CmHeader.paths';
import {GlobalHotKeys} from 'react-hotkeys';

import {ActivePage, AccountType, Permissions, Notification, NotificationInboxActions} from '../CmHeader.types';
import './member-navigation.scss';

const MEMBER_MENU_ID = {
    [ACCOUNT_TYPES.direct]: 'menu-button',
    [ACCOUNT_TYPES.agency]: 'agency-account-menu',
};

// eslint-disable-next-line compat/compat
const getFocusableElements = (domNode: HTMLElement) => Array.from(domNode.querySelectorAll('a:not(.is-disabled), button:not([disabled])'));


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

        // if it switches from false to true, set focus on the first item
        if (isActive === true && prevActive === false) {
            const {menuPanel} = this;

            const {current} = menuPanel;

            const focusableElements = getFocusableElements(current);

            const [firstFocusableElement] = focusableElements;


            (firstFocusableElement as HTMLElement).focus();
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


    downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current

        const focusableElements = getFocusableElements(menu);

        const {activeElement} = document;

        const [firstFocusableEl] = focusableElements;

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === -1) {
            (firstFocusableEl as HTMLElement).focus();
            return;
        }

        if (currentIndex === (focusableElements.length - 1)) {
            (firstFocusableEl as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex + 1];

        (nextFocusableElement as HTMLElement).focus();

    }

    upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current

        const focusableElements = getFocusableElements(menu);

        const {activeElement} = document;

        const currentIndex = focusableElements.findIndex((el) => el === activeElement);

        if (currentIndex === -1) {
            return;
        }

        if (currentIndex === 0) {
            const [nextFocusableElement] = focusableElements.slice(-1);

            (nextFocusableElement as HTMLElement).focus();
            return;
        }

        const nextFocusableElement = focusableElements[currentIndex - 1];

        (nextFocusableElement as HTMLElement).focus();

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
                        <AvatarMenu
                            accountType={accountType}
                            email={email}
                            isActive={isActive}
                            name={name}
                            ref={this.trigger}
                            onClick={this.toggleActive}
                        />

                        {isActive && (
                            <ReactClickOutside
                                id="member-navigation"
                                callback={this.toggleActive}
                                excludeIds={[MEMBER_MENU_ID[accountType]]}>
                                    <GlobalHotKeys
                                        handlers={{
                                            CLOSE: this.toggleActive,
                                            UP: this.upMenu,
                                            DOWN: this.downMenu,
                                        } as {[key: string]: (event?: KeyboardEvent) => void}} keyMap={{
                                        CLOSE: ['esc', 'Escape', 'Tab', 'Shift+Tab'],
                                        DOWN: ['ArrowDown'],
                                        UP: ['ArrowUp'],
                                        }}>
                                    <div ref={this.menuPanel}>
                                        <MemberMenu
                                            accountType={accountType}
                                            active={active}
                                            permissions={permissions}
                                        />
                                    </div>
                                </GlobalHotKeys>
                            </ReactClickOutside>
                        )}
                    </div>
                </li>
            </ul>
        );
    }
}

export {MemberNavigation};

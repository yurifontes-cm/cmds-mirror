import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {ReactKeyControls} from '@cm-utils/react-key-controls';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {AvatarMenu} from './AvatarMenu';
import {NotificationInbox} from './NotificationInbox';
import {MemberMenu} from './MemberMenu';
import {I18N, ACCOUNT_TYPES} from '../CmHeader.constants';
import {Pill} from './Pill';
import {GENERAL_LINKS} from '../CmHeader.paths';
import {ActivePage, AccountType, Permissions, Notification} from '../CmHeader.types';
import './member-navigation.scss';
import {NotificationInboxActions} from './NotificationInboxProvider';

const MEMBER_MENU_ID = {
    [ACCOUNT_TYPES.direct]: 'menu-button',
    [ACCOUNT_TYPES.agency]: 'agency-account-menu',
};

interface Props {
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

class MemberNavigation extends PureComponent<Props> {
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
                    <ReactToggleActive>
                        {({activeKey, toggleActive}) => {
                            return (
                                <div className="cmds-header__drop-down-menu-container" id={MEMBER_MENU_ID[accountType]}>
                                    <AvatarMenu
                                        accountType={accountType}
                                        email={email}
                                        isActive={!activeKey.default}
                                        name={name}
                                        onClick={toggleActive()}
                                    />

                                    {!activeKey.default && (
                                        <ReactClickOutside
                                            id="member-navigation"
                                            callback={toggleActive()}
                                            excludeIds={[MEMBER_MENU_ID[accountType]]}>
                                            <ReactKeyControls
                                                keyMap={{
                                                    esc: toggleActive(),
                                                    escape: toggleActive(),
                                                }}>
                                                <div>
                                                    <MemberMenu
                                                        accountType={accountType}
                                                        active={active}
                                                        permissions={permissions}
                                                    />
                                                </div>
                                            </ReactKeyControls>
                                        </ReactClickOutside>
                                    )}
                                </div>
                            );
                        }}
                    </ReactToggleActive>
                </li>
            </ul>
        );
    }
}

export {MemberNavigation};

import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ACCOUNT_TYPES, AGENCY_ADMIN_PAGES} from '../CmHeader.constants';
import {AgencyAdminNavigation} from './AgencyAdminNavigation';
import {AgencyClientNavigation} from './AgencyClientNavigation';
import {MemberNavigation} from './MemberNavigation';
import {ActivePage, Client, AccountType, Permissions, Notification} from '../CmHeader.types';
import './agency-panel.scss';
import {NotificationInboxActions} from './NotificationInboxProvider';

const appendHashToHex = (color: string): string => (color.startsWith('#') ? color : `#${color}`);

interface AgencyPanelProps {
    active: ActivePage;
    actions: NotificationInboxActions;
    accountId: string;
    accountType: AccountType;
    backgroundColor: string;
    email: string;
    isAgencyAdmin: boolean;
    name: string;
    logoUrl: string;
    siteName: string;
    clients: Client[];
    clientName: string;
    clientId: string;
    permissions: Permissions;
    notifications: Notification[];
}

const AgencyPanel = ({
    active,
    actions,
    accountId,
    backgroundColor,
    permissions,
    email,
    isAgencyAdmin,
    name,
    clientId,
    notifications,
    ...props
}: AgencyPanelProps) => {
    const hexBackground = appendHashToHex(backgroundColor);

    const isAgencyAdminPageActive = AGENCY_ADMIN_PAGES.includes(active);

    const isAgencyPanelActive = permissions.admin === true && isAgencyAdminPageActive;

    return (
        <div
            className={classNames(
                {
                    'is-white': hexBackground === '#ffffff' || hexBackground === '#fff',
                },
                'cmds-header__agency-panel qa-agency-panel'
            )}
            style={{backgroundColor: hexBackground}}>
            <div className="cmds-header__inner">
                <div className="cmds-header__agency-panel-inner">
                    <nav>
                        {isAgencyPanelActive ? (
                            <AgencyAdminNavigation
                                accountId={accountId}
                                clientId={clientId}
                                permissions={permissions}
                                active={active}
                                {...props}
                            />
                        ) : (
                            <AgencyClientNavigation clientId={clientId} {...props} />
                        )}
                    </nav>
                    <nav aria-label="My Account navigation">
                        <MemberNavigation
                            accountType={ACCOUNT_TYPES.agency}
                            actions={actions}
                            permissions={permissions}
                            active={active}
                            email={email}
                            name={name}
                            notifications={notifications}
                        />
                    </nav>
                </div>
            </div>
        </div>
    );
};

export {AgencyPanel};

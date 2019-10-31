import React from 'react';
import classNames from 'classnames';
import {ACCOUNT_TYPES} from '../CmHeader.constants';
import {SiteNavigation} from './SiteNavigation';
import {MemberNavigation} from './MemberNavigation';
import {SiteNavigationPanel} from './SiteNavigationPanel';

import {ActivePage, Permissions, Notification} from '../CmHeader.types';
import {NotificationInboxActions} from './NotificationInboxProvider';

interface DirectHeaderProps {
    active: ActivePage;
    actions: NotificationInboxActions;
    clientId: string;
    hasErrors?: boolean;
    permissions: Permissions;
    billingPlanSelected: boolean;
    billingPlanSource: string;
    email: string;
    name: string;
    notifications: Notification[];
}

const DirectHeader = ({
    active,
    actions,
    clientId,
    permissions,
    billingPlanSelected,
    billingPlanSource,
    email,
    name,
    notifications,
    hasErrors,
}: DirectHeaderProps) => (
    <header
        className={classNames({
            'cmds-cm-header': true,
            'cmds-header--theme-purple': true,
            'qa-site-header': true,
            'qa-site-header-direct': true,
        })}
        role="banner">
        <SiteNavigationPanel isAgencyClient={false}>
            <SiteNavigation
                accountType={ACCOUNT_TYPES.direct}
                active={active}
                clientId={clientId}
                hasErrors={hasErrors}
                permissions={permissions}
            />

            <nav aria-label="Sub navigation" role="navigation">
                <MemberNavigation
                    accountType={ACCOUNT_TYPES.direct}
                    actions={actions}
                    active={active}
                    billingPlanSelected={billingPlanSelected}
                    billingPlanSource={billingPlanSource}
                    email={email}
                    name={name}
                    notifications={notifications}
                    permissions={permissions}
                />
            </nav>
        </SiteNavigationPanel>
    </header>
);

export {DirectHeader};

import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {ACCOUNT_TYPES} from '../CmHeader.constants';
import {SiteNavigation} from './SiteNavigation';
import {MemberNavigation} from './MemberNavigation';
import {SiteNavigationPanel} from './SiteNavigationPanel';

import {Theme, ActivePage, Permissions} from '../CmHeader.types';

interface Props {
    active: ActivePage;
    clientId: string;
    hasErrors?: boolean;
    permissions: Permissions;
    billingPlanSelected: boolean;
    billingPlanSource: string;
    email: string;
    name: string;
    theme: Theme;
}

class DirectHeader extends PureComponent<Props> {
    render() {
        const {active, clientId, permissions, billingPlanSelected, billingPlanSource, email, name, theme, hasErrors} = this.props;

        return (
            <header
                className={classNames({
                    'c-site-header': true,
                    'c-site-header--direct-customer': true,
                    'c-site-header--theme-purple': theme === 'purple',
                    'qa-site-header': true,
                    'qa-site-header-direct': true
                })}
                role="banner"
            >
                <SiteNavigationPanel isAgencyClient={false}>
                    <SiteNavigation accountType={ACCOUNT_TYPES.direct} active={active} clientId={clientId} hasErrors={hasErrors} permissions={permissions} />

                    <nav aria-label="Sub navigation" className="l-grid__item" role="navigation">
                        <MemberNavigation
                            accountType={ACCOUNT_TYPES.direct}
                            active={active}
                            billingPlanSelected={billingPlanSelected}
                            billingPlanSource={billingPlanSource}
                            email={email}
                            name={name}
                        />
                    </nav>
                </SiteNavigationPanel>
            </header>
        );
    }
}

export {DirectHeader};

import React, {PureComponent} from 'react';
import {ACCOUNT_TYPES} from '../CmHeader.constants';
import {AgencyAdminNavigation} from './AgencyAdminNavigation';
import {AgencyClientNavigation} from './AgencyClientNavigation';
import {MemberNavigation} from './MemberNavigation';
import {ActivePage, Client, AccountType} from '../CmHeader.types';
import './agency-panel.scss';

const appendHashToHex = (color: string): string => (color.startsWith('#') ? color : `#${color}`);

interface Props {
    active: ActivePage;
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
}

class AgencyPanel extends PureComponent<Props> {
    render() {
        const {active, backgroundColor, email, isAgencyAdmin, name} = this.props;

        return (
            <div className="c-site-header__agency-admin qa-agency-panel" style={{backgroundColor: appendHashToHex(backgroundColor)}}>
                <div className="l-container">
                    <div className="l-grid l-grid--space-between l-grid--align-middle">
                        <nav className="l-grid__item">
                            {isAgencyAdmin ? <AgencyAdminNavigation {...this.props} /> : <AgencyClientNavigation {...this.props} />}
                        </nav>
                        <nav aria-label="My Account navigation" className="l-grid__item">
                            <MemberNavigation accountType={ACCOUNT_TYPES.agency} active={active} email={email} name={name} />
                        </nav>
                    </div>
                </div>
            </div>
        );
    }
}

export {AgencyPanel};

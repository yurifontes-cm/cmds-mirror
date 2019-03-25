import React, {PureComponent} from 'react';
import classNames from 'classnames';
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

        const hexBackground = appendHashToHex(backgroundColor);

        return (
            <div
                className={classNames({
                    'is-white': hexBackground === '#ffffff' || hexBackground === '#fff'
                }, 'cmds-header__agency-panel c-site-header__agency-admin qa-agency-panel')}
                style={{backgroundColor: hexBackground}}
            >
                <div className="cmds-header__inner">
                    <div className="cmds-header__agency-panel-inner">
                        <nav>{isAgencyAdmin ? <AgencyAdminNavigation {...this.props} /> : <AgencyClientNavigation {...this.props} />}</nav>
                        <nav aria-label="My Account navigation">
                            <MemberNavigation accountType={ACCOUNT_TYPES.agency} active={active} email={email} name={name} />
                        </nav>
                    </div>
                </div>
            </div>
        );
    }
}

export {AgencyPanel};

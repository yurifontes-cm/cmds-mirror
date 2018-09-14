import React from 'react';
import {ACCOUNT_TYPES} from '../../CmHeader.constants';
import {AgencyAdminNavigation} from '../AgencyAdminNavigation';
import {AgencyClientNavigation} from '../AgencyClientNavigation';
import {MemberNavigation} from '../MemberNavigation';

const appendHashToHex = color => (color.startsWith('#') ? color : `#${color}`);

const AgencyPanel = agencyProps => {
    const {active, backgroundColor, email, isAgencyAdmin, name} = agencyProps;

    return (
        <div className="c-site-header__agency-admin qa-agency-panel"
            style={{backgroundColor: appendHashToHex(backgroundColor)}}>
            <div className="l-container">
                <div className="l-grid l-grid--space-between l-grid--align-middle">
                    <nav className="l-grid__item">
                        {isAgencyAdmin ? <AgencyAdminNavigation {...agencyProps} /> : <AgencyClientNavigation {...agencyProps} />}
                    </nav>
                    <nav aria-label="My Account navigation"
                        className="l-grid__item">
                        <MemberNavigation accountType={ACCOUNT_TYPES.agency}
                            active={active}
                            email={email}
                            name={name} />
                    </nav>
                </div>
            </div>
        </div>
    );
};

export {AgencyPanel};

import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import hexToHsl from 'hex-to-hsl';
import {Navigation} from './Navigation';
import {SecondaryNavigation} from './SecondaryNavigation';
import {SkipLinks} from './SkipLinks';
import {AgencyHeader} from './AgencyHeader';
import {ACCOUNT_TYPES} from './CmHeader.constants';
import './CmHeader.scss';

// if it's an agency header, we need to convert the hex to hsl and determine the lightness
const isLightHeader = (accountType, backgroundColor) => {
    console.log(hexToHsl(backgroundColor));
    return accountType === ACCOUNT_TYPES.agency;
};

const clientList = [
    {
        id: 'CF86D1F32FE8D7E9',
        name: 'ab',
    },
    {
        id: 'BA82556ED49ADE7D',
        name: 'awa',
    },
    {
        id: '900647BE60FD78D9',
        name: 'Chris Wright design',
    },
    {
        id: 'EC641DD2562EC5BF',
        name: 'testymctest',
    },
];

console.log('rerun');

class CmHeader extends PureComponent {
    static propTypes = {
        accountType: PropTypes.string,
        backgroundColor: PropTypes.string,
        billingPlanId: PropTypes.string,
        billingPlanSelected: PropTypes.bool,
        clientId: PropTypes.string,
        email: PropTypes.string,
        logoUrl: PropTypes.string,
        name: PropTypes.string,
        permissions: PropTypes.object,
    };

    static defaultProps = {
        accountType: 'direct',
        backgroundColor: '#fff',
        billingPlanSelected: false,
        email: 'blackhole@myemail.com',
        name: '',
        permissions: {
            automation: true,
            campaigns: true,
            insights: true,
            integrations: true,
            overview: true,
            subscribers: true,
            templates: true,
            transactional: true,
        },
    };

    render() {
        const {accountType, backgroundColor, billingPlanSelected, billingPlanId, clientId, email, logoUrl, name, permissions} = this.props;

        return (
            <div>
                <SkipLinks />

                <header
                    className={classNames({
                        'c-site-header': true,
                        'c-site-header--agency': accountType === ACCOUNT_TYPES.agency,
                        'c-site-header--agency-client': accountType === ACCOUNT_TYPES.agency,
                        'c-site-header--direct-customer': accountType === ACCOUNT_TYPES.direct,
                        'qa-site-header': true,
                        't-light-header': isLightHeader(accountType, backgroundColor),
                    })}
                    role="banner"
                >
                    {accountType === 'agency' && (
                        <AgencyHeader backgroundColor={backgroundColor}
                            clientId={clientId}
                            clients={clientList}
                            email={email}
                            logoUrl={logoUrl}
                            name={name}
                        />
                    )}
                    <div className="c-site-header__direct-agency-client">
                        <div className="l-container">
                            <div className="c-site-header__offset">
                                <div className="l-grid l-grid--space-between l-grid--align-middle">
                                    <Navigation accountType={accountType}
                                        clientId={clientId}
                                        permissions={permissions}
                                    />

                                    <SecondaryNavigation
                                        accountType={accountType}
                                        billingPlanId={billingPlanId}
                                        billingPlanSelected={billingPlanSelected}
                                        email={email}
                                        name={name}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        );
    }
}

export {CmHeader};

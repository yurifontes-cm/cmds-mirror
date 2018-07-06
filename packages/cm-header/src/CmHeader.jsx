import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {hexToRgb} from '@cm-utils/hex-to-rgb';
import {isColorDark} from '@cm-utils/is-color-dark';
import {Navigation} from './Navigation';
import {SecondaryNavigationDirect} from './SecondaryNavigationDirect';
import {SkipLinks} from './SkipLinks';
import {AgencyHeader} from './AgencyHeader';
import {AgencyAdditionalNavigation} from './AgencyAdditionalNavigation';
import {ACCOUNT_TYPES} from './CmHeader.constants';

import './CmHeader.scss';

const isLightHeader = (accountType, backgroundColor) => {
    const rgb = hexToRgb(backgroundColor);

    return accountType === ACCOUNT_TYPES.agency && !isColorDark(rgb);
};

const agencyAdminPages = ['billing', 'customize', 'account', 'admin'];

class CmHeader extends PureComponent {
    static propTypes = {
        accountType: PropTypes.string,
        active: PropTypes.string,
        backgroundColor: PropTypes.string,
        billingPlanId: PropTypes.string,
        billingPlanSelected: PropTypes.bool,
        clientId: PropTypes.string,
        clientName: PropTypes.string,
        clients: PropTypes.arrayOf(
            PropTypes.shape({
                id: PropTypes.string,
                name: PropTypes.string,
            })
        ),
        email: PropTypes.string,
        isAgencyAdmin: PropTypes.bool,
        logoUrl: PropTypes.string,
        name: PropTypes.string,
        permissions: PropTypes.shape({
            automation: PropTypes.bool,
            campaigns: PropTypes.bool,
            insights: PropTypes.bool,
            integrations: PropTypes.bool,
            overview: PropTypes.bool,
            subscribers: PropTypes.bool,
            transactional: PropTypes.bool,
        }),
        siteName: PropTypes.string,
    };

    static defaultProps = {
        accountType: 'Direct',
        active: 'overview',
        backgroundColor: '#fff',
        billingPlanSelected: false,
        clients: [],
        email: 'blackhole@myemail.com',
        name: '',
        permissions: {
            automation: true,
            campaigns: true,
            insights: true,
            integrations: true,
            overview: true,
            subscribers: true,
            transactional: true,
            setupguide: false,
        },
        siteName: 'Site',
    };

    render() {
        const {
            accountType,
            active,
            backgroundColor,
            billingPlanSelected,
            billingPlanSource,
            clientId,
            clientName,
            clients,
            email,
            logoUrl,
            name,
            permissions,
            siteName,
        } = this.props;

        const isAgencyAdmin = agencyAdminPages.includes(active);

        return (
            <div>
                <SkipLinks />

                <header
                    className={classNames({
                        'c-site-header': true,
                        'c-site-header--agency': accountType === ACCOUNT_TYPES.agency,
                        'c-site-header--agency-admin': isAgencyAdmin,
                        'c-site-header--agency-client': accountType === ACCOUNT_TYPES.agency,
                        'c-site-header--direct-customer': accountType === ACCOUNT_TYPES.direct,
                        'qa-site-header': true,
                        't-light-header': isAgencyAdmin ? false : isLightHeader(accountType, backgroundColor),
                    })}
                    role="banner"
                >
                    {accountType === ACCOUNT_TYPES.agency && (
                        <AgencyHeader
                            accountType={accountType}
                            active={active}
                            backgroundColor={backgroundColor}
                            clientId={clientId}
                            clientName={clientName}
                            clients={clients}
                            email={email}
                            isAgencyAdmin={isAgencyAdmin}
                            logoUrl={logoUrl}
                            name={name}
                            siteName={siteName}
                        />
                    )}

                    {!isAgencyAdmin && (
                        <div
                            className={classNames({
                                'c-site-header__agency-client': accountType === ACCOUNT_TYPES.agency,
                                'c-site-header__direct-agency-client': true,
                            })}
                        >
                            <div className="l-container">
                                <div className="c-site-header__offset">
                                    <div className="l-grid l-grid--space-between l-grid--align-middle">
                                        <Navigation
                                            accountType={accountType}
                                            active={active}
                                            clientId={clientId}
                                            permissions={permissions}
                                        />

                                        {accountType === ACCOUNT_TYPES.direct ? (
                                            <SecondaryNavigationDirect
                                                accountType={accountType}
                                                active={active}
                                                billingPlanSelected={billingPlanSelected}
                                                billingPlanSource={billingPlanSource}
                                                email={email}
                                                name={name}
                                            />
                                        ) : (
                                            <AgencyAdditionalNavigation clientId={clientId}
                                                permissions={permissions} />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </header>
            </div>
        );
    }
}

export {CmHeader};

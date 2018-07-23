import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {SkipLinks} from './components/SkipLinks';
import {AgencyHeader} from './components/AgencyHeader';
import {DirectHeader} from './components/DirectHeader';
import './CmHeader.scss';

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
        const {accountType, ...headerProps} = this.props;

        const HeaderComponents = {
            Agency: AgencyHeader,
            Direct: DirectHeader,
        };

        const Header = HeaderComponents[accountType] || HeaderComponents.Direct;

        return (
            <div>
                <SkipLinks />

                <Header {...headerProps} />
            </div>
        );
    }
}

export {CmHeader};

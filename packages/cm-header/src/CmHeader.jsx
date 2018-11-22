import React, {Component} from 'react';
import PropTypes from 'prop-types';
import {AgencyHeader} from './components/AgencyHeader';
import {DirectHeader} from './components/DirectHeader';
import './CmHeader.scss';
import {I18N} from './CmHeader.constants';
import {LINKS_SKIP} from './CMHeader.links';

class CmHeader extends Component {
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
        theme: PropTypes.string,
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
        theme: 'purple',
    };

    render() {
        const {accountType, ...headerProps} = this.props;

        return (
            <div>
                <ul className="h-hide-visually"
                    id="skip-links"
                    tabIndex="-1">
                    <li>
                        <a href={LINKS_SKIP.SKIP_PRIMARY_NAVIGATION}>{I18N.SKIP_PRIMARY_NAVIGATION}</a>
                    </li>
                    <li>
                        <a href={LINKS_SKIP.SKIP_SECONDARY_NAVIGATION}>{I18N.SKIP_SECONDARY_NAVIGATION}</a>
                    </li>
                    <li>
                        <a href={LINKS_SKIP.SKIP_MAIN_CONTENT}>{I18N.SKIP_MAIN_CONTENT}</a>
                    </li>
                </ul>

                {accountType === 'Agency' ? <AgencyHeader {...headerProps} /> : <DirectHeader {...headerProps} />}
            </div>
        );
    }
}

export {CmHeader};

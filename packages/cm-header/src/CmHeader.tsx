import React, {Component} from 'react';
import PropTypes from 'prop-types';
import {AgencyHeader} from './components/AgencyHeader';
import {DirectHeader} from './components/DirectHeader';
import './CmHeader.scss';
import {I18N, HEADER_THEME, CHROME_OPTIONS_TYPES, ACCOUNT_TYPES, NAVIGATION_PAGE} from './CmHeader.constants';
import {LINKS_SKIP} from './CmHeader.paths';
import {AccountType, ActivePage, Client, Permissions} from './CmHeader.types';

interface Props {
    accountType: AccountType;
    active: ActivePage;
    backgroundColor: string;
    billingPlanSelected: boolean;
    billingPlanSource: string;
    clientId: string;
    clientName: string;
    email: string;
    clients: Client[];
    logoUrl: string;
    name: string;
    permissions: Permissions;
    siteName: string;
    theme: 'purple' | 'blue';
}

class CmHeader extends Component<Props> {
    static propTypes = {
        /* Displays a specific type of header depending on the account type */
        accountType: PropTypes.oneOf([ACCOUNT_TYPES.agency, ACCOUNT_TYPES.direct]),
        /* Describes what tab should be active in the navigation */
        active: PropTypes.oneOf([
            NAVIGATION_PAGE.overview,
            NAVIGATION_PAGE.campaigns,
            NAVIGATION_PAGE.automation,
            NAVIGATION_PAGE.transactional,
            NAVIGATION_PAGE.insights,
            NAVIGATION_PAGE.integrations
        ]),
        /* Custom background colour for Agency account type */
        backgroundColor: PropTypes.string,
        /* An Id for the billing plan link */
        billingPlanSource: PropTypes.string,
        /* If the billing plan hasn't been selected it displays the upgrade pill */
        billingPlanSelected: PropTypes.bool,
        /* clientId of the user */
        clientId: PropTypes.string,
        /* client */
        clientName: PropTypes.string,
        /* List of clients you receive from calling the /clients endpoint */
        clients: PropTypes.arrayOf(
            PropTypes.shape({
                id: PropTypes.string,
                name: PropTypes.string
            })
        ),
        /* Email address used to get your gravatr image */
        email: PropTypes.string,
        /* If the page is Agency Admin, display a different set of header for Agency */
        isAgencyAdmin: PropTypes.bool,
        /* The url for loading the logo image */
        logoUrl: PropTypes.string,
        /* Name of the client to display in Agency drop down */
        name: PropTypes.string,
        /* A set of permissions that come from configuration, this is a combination of which tabs are active, and other feature flags  */
        permissions: PropTypes.shape({
            automation: PropTypes.bool,
            campaigns: PropTypes.bool,
            insights: PropTypes.bool,
            integrations: PropTypes.bool,
            overview: PropTypes.bool,
            subscribers: PropTypes.bool,
            setupguide: PropTypes.bool,
            transactional: PropTypes.bool,
            /* chromeOptions is set via a cookie CS.ChromeOptions and passed through the header endpoint */
            chromeOptions: PropTypes.oneOf([CHROME_OPTIONS_TYPES.none, CHROME_OPTIONS_TYPES.tabs, CHROME_OPTIONS_TYPES.all])
        }),
        /* Name of the site to display in the Agency panel */
        siteName: PropTypes.string,
        /* Configurable colour theme for the header */
        theme: PropTypes.oneOf([HEADER_THEME.purple, HEADER_THEME.blue])
    };

    static defaultProps = {
        accountType: ACCOUNT_TYPES.direct,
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
            chromeOptions: CHROME_OPTIONS_TYPES.all
        },
        siteName: 'Site',
        theme: 'purple'
    };

    render() {
        const {accountType, ...headerProps} = this.props;

        const {permissions} = headerProps;
        const {chromeOptions} = permissions;

        return (
            <div>
                {chromeOptions !== CHROME_OPTIONS_TYPES.none && (
                    <div>
                        <ul className="h-hide-visually" id="skip-links" tabIndex={-1}>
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

                        {accountType === ACCOUNT_TYPES.agency ? (
                            <AgencyHeader accountType={accountType} {...headerProps} />
                        ) : (
                            <DirectHeader {...headerProps} />
                        )}
                    </div>
                )}
            </div>
        );
    }
}

export {CmHeader};

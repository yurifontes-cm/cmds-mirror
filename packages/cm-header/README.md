# CM Header

Example implementation
```jsx

const BASE_HEADER_URL = 'header';
const CLIENTS_SUFFIX_URL = 'clients';

class HeaderContainer extends Component {
    constructor() {
        super();
        this.state = {
            hasLoaded: false,
            clients: [],
        };
    }

    componentDidMount() {
        const {clientId, callback = () => {}} = this.props;
        // the callback here allows an app to know when the header is ready
        this.fetchHeader(clientId, callback);
    }

    fetchHeader = (clientId, callback) => {
        fetch(`/${BASE_HEADER_URL}/${clientId}`)
            .then(response => response.json())
            .then(response => {
                const {data} = response;

                const {accountType} = data;

                this.setState(() => {
                        return {
                            headerData: {
                                ...data,
                            },
                            isLoaded: true,
                        };
                    },
                    () => {
                        if (accountType === 'Agency') {
                            this.fetchClients();
                        }
                    }
                );
            })
            .then(callback);
    };

    fetchClients = () => {
        fetch(`/${BASE_HEADER_URL}/${CLIENTS_SUFFIX_URL}`)
            .then(response => response.json())
            .then(response => {
                const {data} = response;

                this.setState(() => {
                    return {
                        clients: data,
                    };
                });
            });
    };

    render() {
        const {active, children: render} = this.props;
        const {hasLoaded, headerData, clients} = this.state;

        return render({
            active,
            ...headerData,
            hasLoaded,
            clients,
        });
    }
}
```

In implementation:

```javascript
import React from 'react';
import {HeaderContainer} from './HeaderContainer';
import {CmHeader} from '@cmds/cm-header';

const MyApp = () => (
    <HeaderContainer clientId="123135">
    {(headerProps) => (
        <CmHeader {...headerProps} />
    )}
    </HeaderContainer>
);
```

### Terminology in components

- Header: The entire component, based on an account type (AgencyHeader, DirectHeader)
- Panel:  A block container, containing other components (SiteNavigationPanel, AgencyPanel)
- Menu: A generic container for a navigation used in a dropdown form(AgencyClientMenu, MemberMenu, DropDownMenu)
- Navigation: A list of links (AgencyAdminNavigation, MemberNavigation, SiteNavigation)

### Properties

```javascript
static propTypes = {
        /* Displays a specific type of header depending on the account type */
        accountType: PropTypes.oneOf([
            'Agency',
            'Direct',
        ]),
        /* Describes what tab should be active in the navigation */
        active: PropTypes.oneOf([
            'overview',
            'campaigns',
            'automation',
            'transactional',
            'insights',
            'integrations',
        ]),
        /* Custom background colour for Agency account type */
        backgroundColor: PropTypes.string,
        /* An Id for the billing plan link */
        billingPlanId: PropTypes.string,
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
                name: PropTypes.string,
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
            chromeOptions: PropTypes.oneOf([
                'None',
                'Tabs',
                'All',
            ]),
        }),
        /* Name of the site to display in the Agency panel */
        siteName: PropTypes.string,
        /* Configurable colour theme for the header */
        theme: PropTypes.oneOf([
            'purple',
            'blue',
        ]),
```
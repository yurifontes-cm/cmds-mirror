# CM Header

The header provides you with the raw component for you to set up, and a helper called the `HeaderDataProvider` which handles the data fetching.

The header data provider saves the initial request to Indexed DB saved to the clientId key on page load, it will re-request new data, but serve the stale data first. Client data is always requested fresh.

```tsx
import {Component} from 'React';
import {HeaderDataProvider, CmHeader} from '@cmds/cm-header';

class ExampleApp extends Component {

    render() {
        return (
            <HeaderDataProvider OnHeaderDataError={() => window.location.assign('/error.aspx')} clientId={1234}>
                {({isLoadingNavigation, headerData, clientData}) => (
                    <div>
                        {!isLoadingNavigation && (
                            <div>
                                <CmHeader 
                                    active="campaigns"
                                    clients={clientData}
                                    {...headerData!} />
                                <div>
                                    <h1>The rest of my app</h1>
                                    <p>Weeeeee</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </HeaderDataProvider>
        );
    }
}

```

### Terminology in components

- Header: The entire component, based on an account type (AgencyHeader, DirectHeader)
- Panel:  A block container, containing other components (SiteNavigationPanel, AgencyPanel)
- Menu: A generic container for a navigation used in a dropdown form(AgencyClientMenu, MemberMenu, DropDownMenu)
- Navigation: A list of links (AgencyAdminNavigation, MemberNavigation, SiteNavigation)

### CM Header Properties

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

### HeaderDataProvider properties

```javascript
static propTypes = {
    /* Allows you to set the base url for the requests, defaults to '/header' */
    baseUrl: PropTypes.string,
    /* Client Id is required to load the data */
    clientId: PropTypes.string.isRequired,
    /* hook for when Clients have loaded, passes client data back */
    onClientsLoaded: PropTypes.func,
    /* hook for when Navigation has loaded, passes header data back */
    onNavigationLoaded: PropTypes.func,
    /* hook for when any error happens in the loading of data */
    OnHeaderDataError: PropTypes.func,
}
```

Example implementation Insights:
```jsx

const InsightsRoute = () => (
    <HeaderDataProvider
        clientId={clientId}
        onHeaderDataError={() => {
            window.location.assign('/error.aspx');
        }}>
        {({headerData, clientData, isLoadingNavigation, hasErrors}) => (
            <Fragment>
                {!isLoadingNavigation && (
                    <CmHeader
                        {...headerData}
                        active="insights"
                        clientData={clientData}
                        hasErrors={hasErrors} />
                )}
                <ConfigContainer>
                    {({isLoading, accessibleRoutes}) => {
                        return (
                            <Fragment>
                                {isLoading || isLoadingNavigation ? (
                                    <div className="c-insights-pageloader">
                                        <Spinner
                                            align="center"
                                            size="large" />
                                    </div>
                                ) : (
                                    <Layout accessibleRoutes={accessibleRoutes} />
                                )}
                            </Fragment>
                        );
                    }}
                </ConfigContainer>
            </Fragment>
        )}
    </HeaderDataProvider>
);

```

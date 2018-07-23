# CM Header

Example implementation
```javascript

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
            .then(res => res.json())
            .then(res => {
                const {data} = res;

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
            .then(res => res.json())
            .then(res => {
                const {data} = res;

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


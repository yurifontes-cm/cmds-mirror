import {Component} from 'react';

const handleErrors = response => {
    if (!response.ok) {
        throw Error(response.statusText);
    }
    return response;
};

class HeaderDataProvider extends Component {
    constructor(props) {
        super(props);

        this.state = {
            isLoadingClients: true,
            isLoadingNavigation: true,
        };

        const {baseUrl = '/header'} = this.props;

        this.baseUrl = baseUrl;
    }

    componentDidMount() {
        const {clientId} = this.props;

        this.fetchHeader(clientId);
    }

    fetchClients = () => {
        const {onClientsLoaded = () => {}} = this.props;

        fetch(`${this.baseUrl}/clients`)
            .then(handleErrors)
            .then(res => res.json())
            .then(res => {
                const {data} = res;

                this.setState(() => {
                    return {
                        clientData: data,
                        isLoadingClients: false,
                    };
                });
                onClientsLoaded({data});
            })
            .catch(error => {
                console.log(error);
            });
    };

    fetchHeader = clientId => {
        const {onNavigationLoaded = () => {}} = this.props;

        fetch(`${this.baseUrl}/${clientId}`)
            .then(handleErrors)
            .then(res => res.json())
            .then(res => {
                const {data} = res;

                const {accountType} = data;

                this.setState(() => {
                    return {
                        headerData: {
                            ...data,
                        },
                        isLoadingNavigation: false,
                    };
                });

                onNavigationLoaded({data});

                return accountType;
            })
            .then(accountType => {
                if (accountType !== 'Agency') {
                    return;
                }
                this.fetchClients();
            })
            .catch(error => {
                console.log(error);
            });
    };

    render() {
        const {isLoadingNavigation, isLoadingClients, headerData, clientData} = this.state;

        const {children: render} = this.props;

        return render({
            isLoadingNavigation,
            isLoadingClients,
            headerData,
            clientData,
        });
    }
}

export {HeaderDataProvider};

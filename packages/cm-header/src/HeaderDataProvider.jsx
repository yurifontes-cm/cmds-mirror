import {Component} from 'react';
import idb from 'idb';

const handleErrors = response => {
    if (!response.ok) {
        throw Error(response.statusText);
    }
    return response;
};

const STORAGE = Object.freeze({
    DB_NAME: 'header-db',
    STORE_NAME: 'state',
    KEY_PATH: 'clientId',
    VERSION: 1,
});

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

        this.initialiseStore();
        this.loadInitialData(clientId);
    }

    initialiseStore = () => {
        this.dbPromise = idb.open(STORAGE.DB_NAME, STORAGE.VERSION, upgradeDb => {
            upgradeDb.createObjectStore(STORAGE.STORE_NAME, {
                keyPath: STORAGE.KEY_PATH,
            });
        });
    };

    loadInitialData = clientId => {
        const {onError = () => {}} = this.props;

        this.dbPromise
            .then(db => {
                const tx = db.transaction(STORAGE.STORE_NAME);
                const store = tx.objectStore(STORAGE.STORE_NAME);

                return store.get(clientId);
            })
            .then(lastState => {
                if (!lastState) {
                    return undefined;
                }

                this.setState(() => ({
                    ...lastState,
                    isLoadingNavigation: false,
                }));
                return lastState;
            })
            .catch(onError)
            .then(() => {
                this.fetchHeader(clientId);
                return true;
            });
    };

    persistState = payload => {
        const {onError = () => {}, clientId} = this.props;

        this.dbPromise
            .then(db => {
                const tx = db.transaction(STORAGE.STORE_NAME, 'readwrite');
                const store = tx.objectStore(STORAGE.STORE_NAME);

                store.put({
                    clientId,
                    ...payload,
                });
                return tx.complete;
            })
            .then(() => payload)
            .catch(onError);
    };

    fetchClients = () => {
        const {onClientsLoaded = () => {}, onError = () => {}} = this.props;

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
            .catch(onError);
    };

    fetchHeader = clientId => {
        const {onNavigationLoaded = () => {}, onError = () => {}} = this.props;

        fetch(`${this.baseUrl}/${clientId}`)
            .then(handleErrors)
            .then(res => res.json())
            .then(res => {
                const {data} = res;

                this.setState(() => {
                    return {
                        headerData: {
                            ...data,
                        },
                        isLoadingNavigation: false,
                    };
                });

                onNavigationLoaded({data});
                return data;
            })
            .then(this.persistState)
            .then(data => {
                const {accountType} = data;

                if (accountType !== 'Agency') {
                    return;
                }
                this.fetchClients();
            })
            .catch(onError);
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

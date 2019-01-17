import {Component} from 'react';
import idb from 'idb';
import PropTypes from 'prop-types';
import {Permissions} from './CmHeader.types';

interface HeaderData {
    accountType: 'Agency' | 'Direct';
    backgroundColor: string;
    billingPlanSource: string;
    billingPlanSelected: boolean;
    clientName: string;
    clientId: string;
    email: string;
    logoUrl: string;
    name: string;
    permissions: Permissions;
    siteName: string;
}

const handleErrors = (response: Response): Response => {
    if (!response.ok) {
        throw Error(response.statusText);
    }
    return response;
};

type Storage = {
    DB_NAME: string;
    STORE_NAME: string;
    KEY_PATH: string;
    VERSION: number;
};

const STORAGE: Storage = Object.freeze({
    DB_NAME: 'header-db',
    STORE_NAME: 'state',
    KEY_PATH: 'clientId',
    VERSION: 1
});

interface Props {
    baseUrl: string;
    clientId: string;
    onError: (args?: object) => void;
    onClientsLoaded: (args?: object) => void;
    onNavigationLoaded: (args?: object) => void;
    children: RenderCallback;
}

type Client = {
    id: string;
    name: string;
};

type State = {
    isLoadingClients: boolean;
    isLoadingNavigation: boolean;
    headerData?: HeaderData;
    clientData?: Client[];
};

type RenderProps = {
    isLoadingNavigation: boolean;
    isLoadingClients: boolean;
    headerData?: HeaderData;
    clientData?: Client[];
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class HeaderDataProvider extends Component<Props, State> {
    dbPromise: any;

    static propTypes = {
        /* String for supplying the starting url for header requests */
        baseUrl: PropTypes.string,
        /* Error callback */
        onError: PropTypes.func,
        /* Callback when clients have loaded */
        onClientsLoaded: PropTypes.func,
        /* Callback once navigation has loaded */
        onNavigationLoaded: PropTypes.func,
    }

    static defaultProps = {
        baseUrl: '/header',
        onError: () => {},
        onClientsLoaded: () => {},
        onNavigationLoaded: () => {}
    };

    constructor(props: Props) {
        super(props);

        this.state = {
            isLoadingClients: true,
            isLoadingNavigation: true
        };
    }

    componentDidMount() {
        const {clientId} = this.props;

        this.initialiseStore();
        this.loadInitialData(clientId);
    }

    initialiseStore = () => {
        this.dbPromise = idb.open(STORAGE.DB_NAME, STORAGE.VERSION, upgradeDb => {
            upgradeDb.createObjectStore(STORAGE.STORE_NAME, {
                keyPath: STORAGE.KEY_PATH
            });
        });
    };

    loadInitialData = (clientId: string) => {
        const {onError} = this.props;

        this.dbPromise
            .then((db: any) => {
                const tx = db.transaction(STORAGE.STORE_NAME);
                const store = tx.objectStore(STORAGE.STORE_NAME);

                return store.get(clientId);
            })
            .then((lastState: any) => {
                if (!lastState) {
                    return undefined;
                }

                this.setState(() => ({
                    ...lastState,
                    isLoadingNavigation: false
                }));
                return lastState;
            })
            .catch(onError)
            .then(() => {
                this.fetchHeader(clientId);
                return true;
            });
    };

    persistState = (payload: object) => {
        const {onError, clientId} = this.props;

        this.dbPromise
            .then((db: any) => {
                const tx = db.transaction(STORAGE.STORE_NAME, 'readwrite');
                const store = tx.objectStore(STORAGE.STORE_NAME);

                store.put({
                    clientId,
                    ...payload
                });
                return tx.complete;
            })
            .then(() => payload)
            .catch(onError);
    };

    fetchClients = () => {
        const {baseUrl, onClientsLoaded, onError} = this.props;

        fetch(`${baseUrl}/clients`)
            .then(handleErrors)
            .then(res => res.json())
            .then(res => {
                const {data} = res;

                this.setState(() => {
                    return {
                        clientData: data,
                        isLoadingClients: false
                    };
                });
                onClientsLoaded({data});
            })
            .catch(error => onError(error));
    };

    fetchHeader = (clientId: string) => {
        const {baseUrl, onNavigationLoaded, onError} = this.props;

        fetch(`${baseUrl}/${clientId}`)
            .then(handleErrors)
            .then((res: Response) => res.json())
            .then((res: any) => {
                const {data} = res;

                this.setState(() => {
                    return {
                        headerData: {
                            ...data
                        },
                        isLoadingNavigation: false
                    };
                });

                onNavigationLoaded({data});
                return data;
            })
            .then(this.persistState)
            .then((data: any) => {
                const {accountType} = data;

                if (accountType !== 'Agency') {
                    return;
                }
                this.fetchClients();
            })
            .catch(error => onError(error));
    };

    render() {
        const {isLoadingNavigation, isLoadingClients, headerData, clientData} = this.state;

        const {children: render} = this.props;

        return render({
            isLoadingNavigation,
            isLoadingClients,
            headerData,
            clientData
        });
    }
}

export {HeaderDataProvider};

import {Component} from 'react';
import idb from 'idb';
import PropTypes from 'prop-types';
import {CmHeaderProps} from './CmHeader.types';

type Client = {
    id: string;
    name: string;
};

type Storage = {
    DB_NAME: string;
    STORE_NAME: string;
    KEY_PATH: string;
    VERSION: number;
};

type RenderProps = {
    isLoadingNavigation: boolean;
    isLoadingClients: boolean;
    headerData?: CmHeaderProps;
    clientData?: Client[];
    hasErrors?: boolean;
};

interface HeaderDataProps {
    baseUrl: string;
    clientId: string;
    onHeaderDataError: (errorCode?: number) => void;
    onClientsLoaded: (args?: object) => void;
    onNavigationLoaded: (args?: object) => void;
    children: (args: RenderProps) => JSX.Element | JSX.Element[];
    redirectUrlOnError?: string;
}

type HeaderDataState = {
    isLoadingClients: boolean;
    isLoadingNavigation: boolean;
    headerData?: CmHeaderProps;
    clientData?: Client[];
    hasErrors?: boolean;
    errorCode?: number;
};

const STORAGE: Storage = Object.freeze({
    DB_NAME: 'header-db',
    STORE_NAME: 'state',
    KEY_PATH: 'clientId',
    VERSION: 1,
});

const handleErrors = (response: Response): Response => {
    if (!response.ok) {
        throw Error(response.statusText);
    }
    return response;
};

class HeaderDataProvider extends Component<HeaderDataProps, HeaderDataState> {
    dbPromise: any;
    isPrivateMode: boolean;

    static propTypes = {
        /* String for supplying the starting url for header requests */
        baseUrl: PropTypes.string,
        /* Error callback */
        onHeaderDataError: PropTypes.func,
        /* Callback when clients have loaded */
        onClientsLoaded: PropTypes.func,
        /* Callback once navigation has loaded */
        onNavigationLoaded: PropTypes.func,
    };

    static defaultProps = {
        baseUrl: '/header',
        onHeaderDataError: () => {},
        onClientsLoaded: () => {},
        onNavigationLoaded: () => {},
    };

    constructor(props: HeaderDataProps) {
        super(props);

        this.state = {
            isLoadingClients: true,
            isLoadingNavigation: true,
        };

        this.isPrivateMode = false;
    }

    componentDidMount() {
        const {clientId} = this.props;

        this.initialiseStore();
        this.loadInitialData(clientId);
    }

    componentDidUpdate(prevProps: HeaderDataProps, prevState: HeaderDataState) {
        const {hasErrors, errorCode} = this.state;
        const {onHeaderDataError} = this.props;

        // Fire the callback if the error is a non 404
        if (hasErrors !== prevState.hasErrors && errorCode !== 404) {
            onHeaderDataError(errorCode);
        }
    }

    initialiseStore = () => {
        this.dbPromise = idb
            .open(STORAGE.DB_NAME, STORAGE.VERSION, (upgradeDb: any) => {
                upgradeDb.createObjectStore(STORAGE.STORE_NAME, {
                    keyPath: STORAGE.KEY_PATH,
                });
            })
            .catch((error: Error) => {
                // if we detect an error here we'll stop using IDB
                this.isPrivateMode = true;
            });
    };

    loadInitialData = (clientId: string) => {
        if (this.isPrivateMode) {
            this.fetchHeader(clientId);
        } else {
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
                        isLoadingNavigation: false,
                    }));
                    return lastState;
                })
                .then(() => {
                    this.fetchHeader(clientId);
                    return true;
                })
                .catch((error: any) => error);
        }
    };

    persistState = (payload: object) => {
        const {clientId} = this.props;

        if (this.isPrivateMode) {
            return;
        }

        this.dbPromise
            .then((db: any) => {
                const tx = db.transaction(STORAGE.STORE_NAME, 'readwrite');
                const store = tx.objectStore(STORAGE.STORE_NAME);

                store.put({
                    clientId,
                    ...payload,
                });
                return tx.complete;
            })
            .then(() => payload)
            .catch((error: any) => error);
    };

    fetchClients = () => {
        const {baseUrl, onClientsLoaded} = this.props;

        fetch(`${baseUrl}/clients`, {
            credentials: 'include',
        })
            .then(handleErrors)
            .then((res) => res.json())
            .then((res) => {
                const {data} = res;

                this.setState(() => {
                    return {
                        clientData: data,
                        isLoadingClients: false,
                    };
                });
                onClientsLoaded({data});
            });
    };

    fetchHeader = (clientId: string) => {
        const {baseUrl, onNavigationLoaded} = this.props;

        fetch(`${baseUrl}/${clientId}`, {
            credentials: 'include',
        })
            .then((response) => {
                const {status} = response;

                // if we're in a microservice and don't have access
                // to the monolith - this may 404
                if (status === 404) {
                    this.setState(() => {
                        return {
                            isLoadingNavigation: false,
                            hasErrors: true,
                            errorCode: 404,
                        };
                    });
                }
                if (status !== 404 && !response.ok) {
                    throw Error(response.statusText);
                }

                return response;
            })
            .then((response: Response) => {
                return response.json();
            })
            .then((res: any) => {
                const {data} = res;

                const {billingPlanSelected} = data;

                this.setState(() => {
                    return {
                        headerData: {
                            ...data,
                            // this is here because the json payload returns the reverse
                            billingPlanSelected: !billingPlanSelected,
                        },
                        isLoadingNavigation: false,
                    };
                });

                onNavigationLoaded({data});
                return data;
            })
            .then((data: any) => {
                const {accountType} = data;

                if (accountType === 'Direct') {
                    return data;
                }
                this.fetchClients();
                return data;
            })
            .then(this.persistState)
            .catch((e) => {
                this.setState((currentState) => {
                    const {errorCode} = currentState;

                    return {
                        hasErrors: true,
                        errorCode: errorCode || 500,
                    };
                });
            });
    };

    render() {
        const {isLoadingNavigation, isLoadingClients, headerData, clientData, hasErrors} = this.state;

        const {children: render} = this.props;

        return render({
            isLoadingNavigation,
            isLoadingClients,
            headerData,
            clientData,
            hasErrors,
        });
    }
}

export {HeaderDataProvider};

import {Component} from 'react';
import idb from 'idb';
import PropTypes from 'prop-types';
import {
    CmHeaderProps,
    Notification,
    NotificationInboxAction,
    NotificationMessageBody,
    NotificationInboxActions,
} from './CmHeader.types';
import {FEATURE_FOR_CLIENT_OVERVIEW_UX_REFRESH} from './CmHeader.constants';
import {
    handleErrors,
    hasNoNotifications,
    fetchNotificationData,
    sendNotificationApiRequest,
    NOTIFICATION_API_URL,
} from './CmHeaderUtils';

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
    actions: NotificationInboxActions;
    isLoadingNavigation: boolean;
    isLoadingClients: boolean;
    headerData?: CmHeaderProps;
    clientData?: Client[];
    notifications: Notification[];
    hasErrors?: boolean;
    isHeaderReady: boolean;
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
    notifications: Notification[];
    hasErrors?: boolean;
    errorCode?: number;
};

const STORAGE: Storage = Object.freeze({
    DB_NAME: 'header-db',
    STORE_NAME: 'state',
    KEY_PATH: 'clientId',
    VERSION: 1,
});

const FEATURES_API_VERSION_HEADER = 'application/vnd.cm-api.v1+json';

const getFeaturesQueryString = (featureIds: number[]) => {
    return featureIds.reduce((prev, curr) => `${prev}id=${curr}`, '?');
};

const fetchFeaturesPromise = (): Promise<{[featureId: string]: boolean}> => {
    const featuresUrl = `/cm-api/accounts/current/features${getFeaturesQueryString([FEATURE_FOR_CLIENT_OVERVIEW_UX_REFRESH])}`;

    return fetch(featuresUrl, {
        headers: {
            Accept: FEATURES_API_VERSION_HEADER,
        },
        method: 'GET',
        credentials: 'include',
    })
        .then(handleErrors)
        .then((res) => res.json())
        .then((res) => res.data)
        .catch(() => {
            return {};
        });
}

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
            notifications: [],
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
                .catch((error: any) => {
                    this.setState(() => ({
                        isLoadingNavigation: false,
                    }));
                    this.fetchHeader(clientId);
                    return error;
                });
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

        const fetchHeaderPromise = fetch(`${baseUrl}/${clientId}`, {
            credentials: 'include',
        });

        Promise.all([fetchHeaderPromise, fetchFeaturesPromise()])
            .then(([response, features]) => {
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

                this.setState((lastState: any) => {
                    const lastHeaderData = lastState?.headerData;

                    return {
                        headerData: {
                            ...lastHeaderData,
                            features,
                        },
                    };
                });

                return response;
            })
            .then((response) => {
                return response.json();
            })
            .then((res: any) => {
                const {data: responseData} = res;

                const {billingPlanSelected} = responseData;

                this.setState((lastState) => {
                    return {
                        headerData: {
                            ...lastState.headerData,
                            ...responseData,
                            // this is here because the json payload returns the reverse
                            billingPlanSelected: !billingPlanSelected,
                        },
                        isLoadingNavigation: false,
                    };
                });

                onNavigationLoaded({responseData});
                return responseData;
            })
            .then((data: any) => {
                const {accountType, permissions} = data;

                if (permissions.notificationCenter) {
                    this.fetchNotifications();
                }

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

    fetchNotifications = () => {
        if (hasNoNotifications()) {
            return;
        }

        fetchNotificationData().then((notifications) => {
            this.setState({notifications});
        });
    };

    updateNotificationsState = (action: NotificationInboxAction): boolean => {
        const {notifications} = this.state;
        const toNotificationState = action.toLowerCase();

        if (notifications.every((notification) => notification[toNotificationState] as boolean)) {
            return false;
        }

        const updatedNotifications = notifications.map((notification) => {
            return {
                ...notification,
                [toNotificationState]: true,
            };
        });

        this.setState({
            notifications: updatedNotifications,
        });

        return true;
    };

    // eslint-disable-next-line max-statements
    actionOnNotification = (action: NotificationInboxAction, notificationType: number | undefined) => {
        const {notifications} = this.state;

        const messageBody: NotificationMessageBody = {
            [action]: true,
        };

        switch (action) {
            case NotificationInboxAction.ACTION: {
                if (!notificationType) {
                    return;
                }

                messageBody.inAppNotificationType = notificationType;

                const actionedNotificationIndex = notifications.findIndex(
                    (x) => x.notificationType === notificationType
                );

                const isNotificationExisting = actionedNotificationIndex === -1;

                if (isNotificationExisting) {
                    return;
                }

                if (notifications[actionedNotificationIndex].read) {
                    break;
                }

                // set actioned notification to "read" status
                notifications[actionedNotificationIndex].read = true;
                this.setState({
                    notifications,
                });

                break;
            }
            case NotificationInboxAction.READ: {
                if (!this.updateNotificationsState(action)) {
                    return;
                }
                break;
            }
            case NotificationInboxAction.SEEN: {
                if (!this.updateNotificationsState(action)) {
                    return;
                }
                break;
            }
            default: {
                return;
            }
        }

        sendNotificationApiRequest(NOTIFICATION_API_URL, messageBody, action);
    };

    render() {
        const {isLoadingNavigation, isLoadingClients, headerData, clientData, hasErrors, notifications} = this.state;

        const {children: render} = this.props;

        const isHeaderReady = Boolean(!isLoadingNavigation && headerData && !hasErrors);

        return render({
            actions: {
                actionOnNotification: this.actionOnNotification,
            },
            isLoadingNavigation,
            isLoadingClients,
            isHeaderReady,
            headerData,
            clientData,
            hasErrors,
            notifications,
        });
    }
}

export {HeaderDataProvider};

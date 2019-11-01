import {Component} from 'react';
import {Notification} from '../CmHeader.types';
import PropTypes from 'prop-types';
import {handlErrors} from '../CmHeaderUtils';

const NO_NOTIFICATIONS_KEY = 'cm-has-no-account-notifications';
const NOTIFICATIONS_EXPIRY_KEY = 'cm-account-notifications__expires-in';
// one day
const DEFAULT_EXPIRY = 24 * 60 * 60;
const CURRENT_API_VERSION_HEADER = 'application/vnd.cm-api.v2+json';

interface NotificationInboxProps {
    children: (args: RenderProps) => JSX.Element | JSX.Element[];
    hasNotificationCenterAccess: boolean;
}

interface NotificationInboxState {
    notifications: Notification[];
}

const fetchNotificationData = () => fetch('', {
    method: 'GET',
    credentials: 'include',
}).then(handleErrors)
.then((res) => res.json())
    .then((response) => {
        const notifications = response.data;

        // this.setState({
        //     notifications,
        // });

        if (notifications.length === 0) {
            // this.setHasNoNotificationsCache(DEFAULT_EXPIRY);
        }

        return notifications;
    });

export interface NotificationInboxActions {
    actionOnNotification: (action: NotificationInboxAction, notificationType?: number) => void;
}

export enum NotificationInboxAction {
    ACTION = 'Action',
    READ = 'Read',
    SEEN = 'Seen',
}

type RenderProps = {
    actions: NotificationInboxActions;
    notifications: Notification[];
};

interface MessageBody {
    [action: string]: boolean | number | undefined;
    inAppNotificationType?: number;
}

// copying from app/js/src/utils/getVerificationToken.ts in the monolith :'(
const getCmApiTokenFromCookie = (): string => {
    const [name, xsrf] = document.cookie
        .split(';')
        .find((item) => item.trim().startsWith('API-CSRF-TOKEN='))!
        .split('=');
    return xsrf;
};

const sendApiRequest = (url: string, data: any): Promise<Response> => {
    const tokens = fetch(`/cm-api/getcsrftokens`);
    // map object into FormUrlEncoded format i.e. Action=true&inAppNotificationType=1
    const patchParams = Object.keys(data)
        .map((key) => {
            return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
        })
        .join('&');

    return tokens.then(() => {
        const xsrf = getCmApiTokenFromCookie();

        return fetch(encodeURI(url), {
            headers: {
                'Content-type': 'application/x-www-form-urlencoded',
                Accept: CURRENT_API_VERSION_HEADER,
                'API-XSRF-TOKEN': xsrf,
            },
            method: 'PATCH',
            body: patchParams,
            credentials: 'include',
        });
    });
};

class NotificationInboxProvider extends Component<NotificationInboxProps, NotificationInboxState> {
    notificationAPIUrl: string;
    isPrivateMode: boolean;

    static propTypes = {
        /** Feature flag whether to get account notifications */
        hasNotificationCenterAccess: PropTypes.bool,
    };

    static defaultProps = {
        hasNotificationCenterAccess: false,
    };

    constructor(props: NotificationInboxProps) {
        super(props);

        this.state = {
            notifications: [],
        };

        this.notificationAPIUrl = '/cm-api/accounts/notifications';
        this.isPrivateMode = false;
    }

    clearNotificationLocalStorage = (): void => {
        if (this.isPrivateMode) {
            return;
        }

        localStorage.removeItem(NOTIFICATIONS_EXPIRY_KEY);
        localStorage.removeItem(NO_NOTIFICATIONS_KEY);
    };

    hasNoNotifications = (): boolean => {
        const now = Date.now();

        let expiresInItem;

        try {
            expiresInItem = localStorage.getItem(NOTIFICATIONS_EXPIRY_KEY);
        } catch {
            // if we detect an error here we'll stop using local storage
            this.isPrivateMode = true;
            return false;
        }

        if (!expiresInItem) {
            return false;
        }

        const expiresIn = JSON.parse(expiresInItem);

        if (expiresIn < now) {
            this.clearNotificationLocalStorage();
            return false;
        }

        return localStorage.getItem(NO_NOTIFICATIONS_KEY) ? true : false;
    };

    setHasNoNotificationsCache = (expiresIn: number) => {
        if (this.isPrivateMode) {
            return;
        }

        const now = Date.now();

        const expiryDate = now + expiresIn;

        localStorage.setItem(NO_NOTIFICATIONS_KEY, 'true');
        localStorage.setItem(NOTIFICATIONS_EXPIRY_KEY, `${expiryDate}`);
    };

    componentDidMount() {
        if (this.props.hasNotificationCenterAccess) {
            this.fetchNotifications();
        }
    }

    fetchNotifications = () => {
        if (this.hasNoNotifications()) {
            return;
        }

        fetch(this.notificationAPIUrl, {
            method: 'GET',
            credentials: 'include',
        })
            .then((res) => {
                if (res.ok) {
                    return res.json();
                }
            })
            .then((response) => {
                const notifications = response.data;

                this.setState({
                    notifications,
                });

                if (notifications.length === 0) {
                    this.setHasNoNotificationsCache(DEFAULT_EXPIRY);
                }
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

    actionOnNotification = (action: NotificationInboxAction, notificationType: number | undefined) => {
        const {notifications} = this.state;
        let messageBody: MessageBody = {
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
                if (actionedNotificationIndex !== -1) {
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

        sendApiRequest(this.notificationAPIUrl, messageBody)
            .then((res) => {
                if (res.ok && action === NotificationInboxAction.ACTION) {
                    return res.json();
                }
            })
            .then((response) => {
                if (action !== NotificationInboxAction.ACTION) {
                    return;
                }

                const link = response.data._links.action.href;
                if (link) {
                    window.location.assign(link);
                }
            });
    };

    render() {
        const {notifications} = this.state;
        const {children: render} = this.props;

        return render({
            actions: {
                actionOnNotification: this.actionOnNotification,
            },
            notifications,
        });
    }
}

export {NotificationInboxProvider};

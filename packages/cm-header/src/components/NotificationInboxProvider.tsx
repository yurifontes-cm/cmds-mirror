import { Component } from 'react';
import { Notification } from '../CmHeader.types';
import PropTypes from 'prop-types';

const NO_NOTIFICATIONS_KEY = 'cm-has-no-account-notifications';
const NOTIFICATIONS_EXPIRY_KEY = 'cm-account-notifications__expires-in';
// one day
const DEFAULT_EXPIRY = 24 * 60 * 60;

interface NotificationInboxProps {
    children: (args: RenderProps) => JSX.Element | JSX.Element[];
    hasNotificationCenterAccess: boolean;
}

interface NotificationInboxState {
    notifications: Notification[];
}

export interface NotificationInboxActions {
    actionOnNotification: (notificationType: number) => void;
    markAllAsRead: () => void;
    viewedNotifications: () => void;
}

type RenderProps = {
    actions: NotificationInboxActions;
    notifications: Notification[];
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

        this.notificationAPIUrl = '/cm-api/accountNotification';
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

        fetch(`${this.notificationAPIUrl}/current`, {
            method: 'GET',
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

    actionOnNotification = (notificationType: number) => {
        const { notifications } = this.state;
        const actionedNotification = notifications.find((x) => x.notificationType === notificationType);

        if (!actionedNotification) {
            return;
        }

        actionedNotification.read = true;

        this.setState({
            notifications: [...notifications, actionedNotification],
        });

        fetch(`${this.notificationAPIUrl}/takenaction?inAppNotificationType=${notificationType}`, {
            method: 'POST',
            credentials: 'include',
        })
            .then((res) => {
                if (res.ok) {
                    return res.json();
                }
            })
            .then((response) => {
                const actionLink = response.data;

                if (actionLink) {
                    window.location.assign(actionLink);
                }
            });
    };

    markAllAsRead = () => {
        const { notifications } = this.state;

        if (notifications.every((notification) => notification.read)) {
            return;
        }

        const readNotifications = notifications.map((notification) => {
            return {
                ...notification,
                read: true,
            };
        });

        this.setState({
            notifications: readNotifications,
        });

        fetch(`${this.notificationAPIUrl}/markallasread`, {
            method: 'POST',
            credentials: 'include',
        });
    };

    viewedNotifications = () => {
        if (this.state.notifications.every((notification) => notification.seen)) {
            return;
        }

        fetch(`${this.notificationAPIUrl}/seennotifications`, {
            method: 'POST',
            credentials: 'include',
        });
    };

    render() {
        const { notifications } = this.state;

        const { children: render } = this.props;

        return render({
            actions: {
                actionOnNotification: this.actionOnNotification,
                markAllAsRead: this.markAllAsRead,
                viewedNotifications: this.viewedNotifications,
            },
            notifications,
        });
    }
}

export { NotificationInboxProvider };

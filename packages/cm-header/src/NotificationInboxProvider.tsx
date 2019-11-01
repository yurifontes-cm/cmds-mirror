import {Component} from 'react';
import {Notification} from './CmHeader.types';
import PropTypes from 'prop-types';
import {handleErrors, getCmApiTokenFromCookie, sendApiRequest, hasNoNotifications, fetchNotificationData, NOTIFICATION_API_URL} from './CmHeaderUtils';

interface NotificationInboxProps {
    children: (args: RenderProps) => JSX.Element | JSX.Element[];
    hasNotificationCenterAccess: boolean;
}

interface NotificationInboxState {
    notifications: Notification[];
}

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

class NotificationInboxProvider extends Component<NotificationInboxProps, NotificationInboxState> {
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
    }

    componentDidMount() {
        const {hasNotificationCenterAccess} = this.props;

        if (hasNotificationCenterAccess) {
            this.fetchNotifications();
        }
    }

    fetchNotifications = () => {
        if (hasNoNotifications()) {
            return;
        }

        fetchNotificationData().then((notifications) => {
            this.setState({notifications});
        })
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

        const messageBody: MessageBody = {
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

        sendApiRequest(NOTIFICATION_API_URL, messageBody)
            .then(handleErrors)
            .then((res) => {
                if (action === NotificationInboxAction.ACTION) {
                    return res.json();
                }
                return null;

            })
            .then((response) => {
                if (action !== NotificationInboxAction.ACTION) {
                    return;
                }

                // eslint-disable-next-line dot-notation
                const link = response.data['_links'].action.href;
        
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

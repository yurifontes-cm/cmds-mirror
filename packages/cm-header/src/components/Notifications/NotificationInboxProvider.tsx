import {Component} from 'react';
import {Notification, NotificationMessageBody} from '../../CmHeader.types';
import PropTypes from 'prop-types';
import {
    sendNotificationApiRequest,
    hasNoNotifications,
    fetchNotificationData,
    NOTIFICATION_API_URL,
    fetchNotificationsFeature,
} from '../../CmHeaderUtils';
import {NotificationInboxActions, NotificationInboxAction} from '../../CmHeader.types';

interface NotificationInboxProps {
    children: (args: RenderProps) => JSX.Element | JSX.Element[];
    hasNotificationCenterAccess: boolean;
}

interface NotificationInboxState {
    notifications: Notification[];
    useAccountManagementApiForNotifications: boolean;
}

type RenderProps = {
    actions: NotificationInboxActions;
    notifications: Notification[];
};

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
            useAccountManagementApiForNotifications: false,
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

        const featureCheck = fetchNotificationsFeature()
            .then((useAccountManagementApi: boolean) => {
                this.setState({useAccountManagementApiForNotifications: useAccountManagementApi});
            });

        featureCheck
            .then(() => {
                const {useAccountManagementApiForNotifications} = this.state;

                fetchNotificationData(useAccountManagementApiForNotifications).then((notifications) => {
                    this.setState({notifications});
                });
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
        const {notifications, useAccountManagementApiForNotifications} = this.state;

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

        sendNotificationApiRequest(useAccountManagementApiForNotifications, messageBody, action);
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

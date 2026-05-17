import React from 'react';
import {Notification, NotificationInboxActions} from '../../CmHeader.types';

interface NotificationsContextProps {
    notifications: Notification[];
    notificationsActions: NotificationInboxActions;
}

const NotificationsContext = React.createContext<NotificationsContextProps>({
    notifications: [],
    notificationsActions: {
        actionOnNotification: () => {},
    },
});

interface NotificationsContextProvider {
    children: React.ReactNode;
    notificationsActions: NotificationInboxActions;
    notifications: Notification[];
}

function NotificationsContextProvider({children, notificationsActions, notifications}: NotificationsContextProvider) {
    return (
        <NotificationsContext.Provider
            value={{
                notificationsActions,
                notifications,
            }}>
            {children}
        </NotificationsContext.Provider>
    );
}

export {NotificationsContextProvider, NotificationsContext};

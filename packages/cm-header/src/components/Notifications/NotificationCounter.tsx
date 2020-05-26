import React from 'react';
import {Notification} from '../../CmHeader.types';

interface NotificationCounterProps {
    notifications: Notification[];
}

const NotificationCounter = ({notifications}: NotificationCounterProps) => {
    return (
        <div className="cmds-notification-inbox__count">
            {notifications.filter((x) => !x.seen).length}
        </div>
    )
}

export {NotificationCounter};
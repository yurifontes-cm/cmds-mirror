import React, {Component} from 'react';
import {NotificationInbox} from '../src/';

let notifications = [
    {
        title: 'Protect your subscribers’ data',
        message: 'Enable two-step verification to add a second layer of protection to your account.',
        linkText: 'Set up now',
        link: '',
        read: false,
        timestamp: '2 hours ago',
    },
];

interface HeaderProps {
    className?: string;
    children: React.ReactNode | React.ReactNode[];
}

const Header = ({className, children}: HeaderProps) => (
    <div
        className={className}
        style={{
            display: 'flex',
            justifyContent: 'flex-end',
            padding: '50px',
            backgroundColor: !className && 'rgb(67, 77, 93)',
            color: !className && 'white',
        }}>
        <div>menu 1</div>
        {children}
        <div>menu 2</div>
    </div>
);

const LightHeaderNoNotifications = () => {
    return (
        <Header className="t-light-header">
            <NotificationInbox />
        </Header>
    );
};

const LightHeaderNewUnreadNotifications = () => {
    return (
        <Header className="t-light-header">
            <NotificationInbox newNotificationCount={1} notifications={notifications} />
        </Header>
    );
};

const LightHeaderReadNotifications = () => {
    notifications[0].read = true;

    return (
        <Header className="t-light-header">
            <NotificationInbox newNotificationCount={0} notifications={notifications} />
        </Header>
    );
};

const DarkHeaderNoNotifications = () => {
    return (
        <Header>
            <NotificationInbox />
        </Header>
    );
};

const DarkHeaderNewUnreadNotifications = () => {
    return (
        <Header>
            <NotificationInbox newNotificationCount={1} notifications={notifications} />
        </Header>
    );
};

const DarkHeaderReadNotifications = () => {
    notifications[0].read = true;

    return (
        <Header>
            <NotificationInbox newNotificationCount={0} notifications={notifications} />
        </Header>
    );
};

const examples = [
    {
        name: 'No notifications',
        category: 'Light Header',
        component: LightHeaderNoNotifications,
    },
    {
        name: 'New unread notifications',
        category: 'Light Header',
        component: LightHeaderNewUnreadNotifications,
    },
    {
        name: 'Read notifications',
        category: 'Light Header',
        component: LightHeaderReadNotifications,
    },
    {
        name: 'No notifications',
        category: 'Dark Header',
        component: DarkHeaderNoNotifications,
    },
    {
        name: 'New unread notifications',
        category: 'Dark Header',
        component: DarkHeaderNewUnreadNotifications,
    },
    {
        name: 'Read notifications',
        category: 'Dark Header',
        component: DarkHeaderReadNotifications,
    },
];

export {examples};

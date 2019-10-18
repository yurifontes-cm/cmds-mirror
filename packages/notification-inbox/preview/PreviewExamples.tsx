import React, {Component} from 'react';
import {NotificationInbox} from '../src/';

const lightTheme = 't-light-header';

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

const NoNotifications = (className?: string) => {
    return (
        <Header className={className}>
            <NotificationInbox />
        </Header>
    );
};

const NewUnreadNotifications = (className?: string) => {
    notifications[0].read = false;

    return (
        <Header className={className}>
            <NotificationInbox newNotificationCount={1} notifications={notifications} />
        </Header>
    );
};

const ReadNotifications = (className?: string) => {
    notifications[0].read = true;

    return (
        <Header className={className}>
            <NotificationInbox newNotificationCount={0} notifications={notifications} />
        </Header>
    );
};

const examples = [
    {
        name: 'No notifications',
        category: 'Light Header',
        component: () => NoNotifications(lightTheme),
    },
    {
        name: 'New unread notifications',
        category: 'Light Header',
        component: () => NewUnreadNotifications(lightTheme),
    },
    {
        name: 'Read notifications',
        category: 'Light Header',
        component: () => ReadNotifications(lightTheme),
    },
    {
        name: 'No notifications',
        category: 'Dark Header',
        component: () => NoNotifications(),
    },
    {
        name: 'New unread notifications',
        category: 'Dark Header',
        component: () => NewUnreadNotifications(),
    },
    {
        name: 'Read notifications',
        category: 'Dark Header',
        component: () => ReadNotifications(),
    },
];

export {examples};

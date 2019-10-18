import React, {Component} from 'react';
import {NotificationInbox} from '../src/';

const MyWorkingComponent = () => <div>This definitely works</div>;
const LightHeaderNoNotifications = () => {
    return (
        <div className="t-light-header" style={{display: 'flex', justifyContent: 'flex-end'}}>
            <div>menu 1</div>
            <NotificationInbox />
            <div>menu 2</div>
        </div>
    );
};

const LightHeaderNewUnreadNotifications = () => {
    const notifications = [
        {
            title: 'Protect your subscribers’ data',
            message: 'Enable two-step verification to add a second layer of protection to your account.',
            linkText: 'Set up now',
            link: '',
            read: false,
            timestamp: '2 hours ago',
        },
    ];

    return (
        <div className="t-light-header" style={{display: 'flex', justifyContent: 'flex-end'}}>
            <div>menu 1</div>
            <NotificationInbox newNotificationCount={1} notifications={notifications} />
            <div>menu 2</div>
        </div>
    );
};

const LightHeaderReadNotifications = () => {
    const notifications = [
        {
            title: 'Protect your subscribers’ data',
            message: 'Enable two-step verification to add a second layer of protection to your account.',
            linkText: 'Set up now',
            link: '',
            read: true,
            timestamp: '2 hours ago',
        },
    ];

    return (
        <div className="t-light-header" style={{display: 'flex', justifyContent: 'flex-end', padding: '50px'}}>
            <div>menu 1</div>
            <NotificationInbox newNotificationCount={0} notifications={notifications} />
            <div>menu 2</div>
        </div>
    );
};

const DarkHeaderReadNotifications = () => {
    const notifications = [
        {
            title: 'Protect your subscribers’ data',
            message: 'Enable two-step verification to add a second layer of protection to your account.',
            linkText: 'Set up now',
            link: '',
            read: true,
            timestamp: '2 hours ago',
        },
    ];

    return (
        <div style={{display: 'flex', justifyContent: 'flex-end', backgroundColor: 'rgb(67, 77, 93)', padding: '50px'}}>
            <div>menu 1</div>
            <NotificationInbox newNotificationCount={0} notifications={notifications} />
            <div>menu 2</div>
        </div>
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
        name: 'Read notifications',
        category: 'Dark Header',
        component: DarkHeaderReadNotifications,
    },
];

export {examples};

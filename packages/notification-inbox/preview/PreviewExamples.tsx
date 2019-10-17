import React, {Component} from 'react';
import {NotificationInbox} from '../src/';

const MyWorkingComponent = () => <div>This definitely works</div>;
const Test = () => <NotificationInbox>Hu</NotificationInbox>;

const examples = [
    {
        name: 'It might work',
        category: 'You can add a Category',
        component: Test,
    },
];

export {examples};

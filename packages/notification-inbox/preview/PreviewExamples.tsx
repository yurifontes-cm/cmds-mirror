import React, {Component} from 'react';
import {NotificationInbox} from '../src/';

const MyWorkingComponent = () => <div>This definitely works</div>;
const Test = () => (
    <div className="t-light-header" style={{display: 'flex', justifyContent: 'flex-end'}}>
        <div>menu 1</div>
        <NotificationInbox>children</NotificationInbox>
        <div>menu 2</div>
    </div>
);

const examples = [
    {
        name: 'It might work',
        category: 'You can add a Category',
        component: Test,
    },
];

export {examples};

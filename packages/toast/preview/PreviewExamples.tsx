import React, {Component} from 'react';
import {Toast} from '../src';

const examples = [
    {
        name: 'Default',
        component: () => (
            <Toast>
                <h3 className="cmds-toast__heading">Journey off</h3>
                <p>No new subscribers will enter the journey.</p>
                <p>Existing subscribers will continue to move through the journey steps but no emails will be sent.</p>
            </Toast>
        )
    },
    {
        name: 'Success',
        component: () => (
            <Toast appearance="success">
                <h3 className="cmds-toast__heading">Sign up forms</h3>
                <p>
                    Make it easy for <a href="#">people to join your list</a> from your site, Facebook, or your iPad.
                </p>
            </Toast>
        )
    },
    {
        name: 'Error',
        component: () => (
            <Toast appearance="error">
                <p>Can’t duplicate ‘Welcome template’ right now. <a href="#">Refresh</a></p>
            </Toast>
        )
    }
];

export {examples};

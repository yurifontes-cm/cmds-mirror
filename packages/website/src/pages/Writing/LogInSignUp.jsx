import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {Alert} from '../../components/Alert';
import {Button} from '@cmds/button';

const LogInSignUp = () => {
    useEffect(() => {
        document.title = `CMDS Website | Log in, log out, sign up`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Log in, log out, sign up"
                introduction="Or is it login, logout, signup? Grammar mistakes are frequently made around login and signup elements. Here’s how to make sure you get things right every time."
            />
            <div className="cmds-docs-typography">
                <h2>Buttons, menu items</h2>
                <p>
                    If the user is performing the action, by clicking a button, menu item or otherwise, you want the
                    verb form:
                </p>
                <ul>
                    <li>Log in</li>
                    <li>Log out</li>
                    <li>Sign up</li>
                </ul>
                <p>
                    If you’re still unsure, ask yourself “what is the user doing?” If the answer is “logging in”,
                    “logging out”, or “signing up”, then you want the verb form.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper" style={{fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif'}}>
                <UsagePanel type="correct">
                    <Button appearance="flat-primary" id="example-1">Log in</Button>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <Button appearance="flat-primary" id="example-2">Login</Button>
                </UsagePanel>
            </div>
            <div className="cmds-docs-typography">
                <h2>The page or form itself</h2>
                <p>If you’re referring to the login page or signup form itself, you want the noun form:</p>
                <ul>
                    <li>The login page</li>
                    <li>The signup form</li>
                </ul>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Edit the signup form.</UsagePanel>
                <UsagePanel type="incorrect">Edit the sign up form.</UsagePanel>
            </div>
            <Alert>
                The phrase <em>signup form</em> is being phased out &mdash; it should be referred to as a{' '}
                <em>subscribe form</em>.
            </Alert>
        </div>
    );
};

export {LogInSignUp};

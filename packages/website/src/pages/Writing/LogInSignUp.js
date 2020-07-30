import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {Alert} from '../../components/Alert';
import {Button} from '@cmds/button';

const LogInSignUp = () => {
    useEffect(() => {
        document.title = `CMDS Website | Log in, log out, sign up`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Log in, log out, sign up"
                introduction="Or is it login, logout, signup? Grammar mistakes are frequently made around login and signup elements. Here’s how to make sure you get things right every time."
            />
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Buttons, menu items</h2>
                <p>
                    If the user is performing the action, by clicking a button, menu item or otherwise, you want the
                    verb form:
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">Log in</li>
                    <li className="cmds-docs-writing-list__item">Log out</li>
                    <li className="cmds-docs-writing-list__item">Sign up</li>
                </ul>
                <p>
                    If you’re still unsure, ask yourself “what is the user doing?” If the answer is “logging in”,
                    “logging out”, or “signing up”, then you want the verb form.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <Button id="example-1">Log in</Button>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <Button id="example-2">Login</Button>
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">The page or form itself</h2>
                <p>If you’re referring to the login page or signup form itself, you want the noun form:</p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">The login page</li>
                    <li className="cmds-docs-writing-list__item">The signup form</li>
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

import React from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {Alert} from '../../components/Alert';


const Validation = () => {
    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading title="Validation" introduction="Validation is performed as a result of user input. When the user misses something, or doesn’t get a format correct, the message should be direct, specific, in an imperative voice, and non-blaming. The goal is to resolve the issue as quickly as possible." />
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Be direct, be specific, and use an imperative voice</h2>
                <p>We want users to be able to resolve issues as quickly as possible.</p>
            </div>
            <Alert>
                Red text worries people. For long sentences, they see the color and often don’t read the content. If you have to use red, use it sparingly, and keep your validation messages short.
            </Alert>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Enter an email address
                </UsagePanel>
                <UsagePanel type="incorrect">
                    It seems you forgot something here
                </UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Passwords must be at least 8 characters in length
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Please use a longer password
                </UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Use the <strong>MM/DD/YYYY</strong> date format
                </UsagePanel>
                <UsagePanel type="incorrect">
                    You’ve used the wrong date format
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Don’t soften the tone unless it’s our fault</h2>
                <p>With validation messaging, <em>sorry</em> and <em>please</em> get in the way of resolving the issue quickly.</p>
                <p>If it&rsquo;s our fault, including issues with third party vendors, absolutely apologise. If the user caused the problem, simply be direct, without blaming them.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Passwords must be at least 8 characters in length
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Sorry, your password needs to be at least 8 characters long
                </UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Enter a valid email address
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Please enter a valid email address
                </UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Sorry, our server isn’t responding. Please try again.
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Our server isn’t responding. Try again.
                </UsagePanel>
            </div>

        </div>
    )
}

export {Validation};
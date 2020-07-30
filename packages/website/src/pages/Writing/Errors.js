import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {Alert} from '../../components/Alert';
import {Spacing} from '@cmds/spacing';

const Errors = () => {
    useEffect(() => {
        document.title = `CMDS Website | Errors`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Errors"
                introduction="How we handle errors defines our personality as a company. Here more than anywhere, it&rsquo;s important to be human and understanding, while not insulting the reader&rsquo;s intelligence. Depending on the severity of the error, sometimes the copy will need to reassure the reader as well."
            />
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Be direct, be specific, and use an imperative voice</h2>
                <p>
                    Most importantly, <strong>be honest</strong>. Things break on the internet, and the more up front we
                    are, the better our reputation will be with customers. If we&rsquo;re trying to hide why something
                    broke, we&rsquo;ve built the feature incorrectly.
                </p>
            </div>
            <Alert>
                Red text or a red background worries people. For long sentences, they see the color and often
                don&rsquo;t read the content. If you have to use red, use it sparingly.
            </Alert>
            <div className="cmds-docs-stage-content-block">
                <Spacing top="medium">
                    <h2 className="cmds-docs-heading-size-large">Be specific, be sincere</h2>
                    <p>
                        Non-specific, or “humorous” error messages can quickly become infuriating, especially after
                        seeing them multiple times.
                    </p>
                </Spacing>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Sorry, we couldn&rsquo;t contact our servers</UsagePanel>
                <UsagePanel type="incorrect">Something broke!</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Give the reader something to do</h2>
                <p>
                    If a reader can possibly resolve an issue themselves, give them the agency to do so. If not, show
                    respect for their time and let them know we’re aware of the problem.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
                    <p>
                        Our transactional service is busy, and hasn&rsquo;t responded quickly enough. Wait a few
                        moments, then try to <a href="/#/writing/errors">send your message again</a>.
                    </p>
                    <p>
                        If you&rsquo;re still having trouble, check our{' '}
                        <a href="https://status.campaignmonitor.com">status page</a> for known issues, or{' '}
                        <a href="https://help.campaignmonitor.com/contact">contact support</a>.
                    </p>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
                    <p>They&rsquo;ll be back in a few minutes.</p>
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">
                    Don’t be too technical, but don’t insult their intelligence
                </h2>
                <p>
                    There’s no point getting down to the nitty gritty of how our system is architected — leave that for
                    logs. But non-specific, or intentionally obscure error messages only lead to frustration. Give users
                    the information they need not only to understand, but to be able to troubleshoot, or feel useful.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <h3>Sorry, we couldn&rsquo;t contact our servers</h3>
                    <p>Our engineers have been notified and are working on the problem.</p>
                    <p>
                        Keep an eye on our <a href="https://status.campaignmonitor.com">status page</a> for the latest
                        updates.
                    </p>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <h3>Latency exceeded 1800ms</h3>
                    <p>AWS cluster east has timed out [Err: AE32-436].</p>
                </UsagePanel>
            </div>
        </div>
    );
};

export {Errors};

import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {Button} from '@cmds/button';

const AddressingUsers = () => {
    useEffect(() => {
        document.title = `CMDS Website | Addressing users`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Addressing Users"
                introduction="Keep things conversational, as if addressing the user directly (second person)."
            />
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Focus on what the user can do</h2>
                <p>
                    When addressing a user, focus on what they can achieve with our product, rather than what our
                    product does for them.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Create amazing things with our email builder.</UsagePanel>
                <UsagePanel type="incorrect">Our email builder lets you create amazing things.</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">No user shame</h2>
                <p>Don’t bully a user into a choice, or make them feel that their choice is wrong.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <div className="cmds-g-layout-grouping">
                        <Button id="example-1">Sign up</Button>
                        <Button id="example-1-secondary" appearance="link-secondary">
                            Skip
                        </Button>
                    </div>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <div className="cmds-g-layout-grouping">
                        <Button id="example-2">Sign up</Button>
                        <Button id="example-2-secondary" appearance="link-secondary">
                            Nope, I don’t wanna be cool
                        </Button>
                    </div>
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">You and your</h2>
                <p>Use these wherever appropriate, as if talking directly to the user.</p>
                <p>Even if someone technically doesn’t own, or didn’t create something, still use “your”.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Copy your templates to another account.</UsagePanel>
                <UsagePanel type="incorrect">Copy the templates to another account.</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">I, me, and my</h2>
                <p>Only use these when you need to write from the user’s point of view. For example:</p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">I agree with the terms and conditions</li>
                    <li className="cmds-docs-writing-list__item">Remind me tomorrow</li>
                    <li className="cmds-docs-writing-list__item">Change my location</li>
                </ul>
                <h2 className="cmds-docs-heading-size-large">Referring to Campaign Monitor and its features</h2>
                <p>
                    Avoid the word ‘we’ — focus on what a user can do with Campaign Monitor, rather than what we’re
                    doing for them.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Try these great new templates for your email campaigns.</UsagePanel>
                <UsagePanel type="incorrect">We’ve made these great new templates, just for you!</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <p>An exception is if we’re personally involved in a process.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Thanks! We’ll review your approval information and respond within a few days.
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <p>Products are capitalized, but features are not.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Campaign Monitor’s email builder.</UsagePanel>
                <UsagePanel type="incorrect">Campaign Monitor’s Email Builder.</UsagePanel>
            </div>
        </div>
    );
};

export {AddressingUsers};

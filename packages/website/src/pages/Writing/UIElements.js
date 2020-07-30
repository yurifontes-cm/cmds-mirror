import React from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {Table, Tr, Th, Td} from '../../components/Table';
import {Button} from '@cmds/button';
import buttonConfusion from './button-confusion.jpg';

const UIElements = () => {
    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading title="UI Elements" introduction="Specific UI elements have specific guidelines." />
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Be direct, be specific, and use an imperative voice</h2>
                <p>Most importantly, <strong>be honest</strong>. Things break on the internet, and the more up front we are, the better our reputation will be with customers. If we&rsquo;re trying to hide why something broke, we&rsquo;ve built the feature incorrectly.</p>
                <h2 className="cmds-docs-heading-size-large">Buttons</h2>
                <p>Button text should be descriptive, short, and relevant. Ensure the primary CTA describes the action that will be performed.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <div style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                        <div style={{marginBottom: '1rem'}}>Copy the <strong>new business</strong> template to <strong>this client</strong>?</div>
                        <div className="cmds-g-layout-grouping cmds-g-layout-horizontal-center">
                            <Button id="example-1">Copy Template</Button>
                            <Button id="example-1-secondary" appearance="link-secondary">Cancel</Button>
                        </div>
                    </div>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <div style={{textAlign: 'center', paddingTop: '1rem', paddingBottom: '1rem'}}>
                        <div style={{marginBottom: '1rem'}}>Copy the <strong>new business</strong> template to <strong>this client</strong>?</div>
                        <div className="cmds-g-layout-grouping cmds-g-layout-horizontal-center">
                            <Button id="example-2">OK</Button>
                            <Button id="example-2-secondary" appearance="link-secondary">Cancel</Button>
                        </div>
                    </div>
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Button labels</h2>
                <p>Always make clear exactly what action each button represents, unlike this classic screenshot.</p>
                <div><img src={buttonConfusion} alt="A dialog box asking if the user wants to cancel their reservation, with the options “Cancel” and “Yes”" /></div>
                <p>For standard button responses, we mostly follow <a href="https://material.io/guidelines/style/writing.html?account=all">Google&rsquo;s Material Design</a>.</p>
            </div>
            <Table>
                <thead>
                    <Tr>
                        <Th width="20%">
                            Button
                        </Th>
                        <Th>
                            Usage
                        </Th>
                    </Tr>
                </thead>
                <tbody>
                    <Tr>
                        <Td>
                            [Action]
                        </Td>
                        <Td>
                            Make sure the terms and verbs used are consistent across the application.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Back
                        </Td>
                        <Td>
                            Allows multi-step processes.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Cancel
                        </Td>
                        <Td>
                            Cancels an action.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Dismiss
                        </Td>
                        <Td>
                            Causes a message or dialog to disappear without any consequences.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Done
                        </Td>
                        <Td>
                            Confirms the completion of a multi-step process.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Learn more
                        </Td>
                        <Td>
                            Takes a user to additional content.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Cancel
                        </Td>
                        <Td>
                            Cancels an action.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Next
                        </Td>
                        <Td>
                            Takes a user to the next step of a multi-step process.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            No thanks
                        </Td>
                        <Td>
                            Allows a user to decline.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Not now
                        </Td>
                        <Td>
                            Lets a user postpone an action or decision. Use only when the call to cation in the dialog is essential
                            to the functionality of the product, for legal reasons, or another urgent reason. Do not use as an
                            alternative to &ldquo;No thanks&rdquo;.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            OK
                        </Td>
                        <Td>
                            Allows the user to confirm an action that&rsquo;s relevant to the task at hand.
                        </Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Skip
                        </Td>
                        <Td>
                            Gives the user a way to avoid an interruption and proceed with a task.
                        </Td>
                    </Tr>
                </tbody>
            </Table>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Headings and subheadings</h2>
                <p>Headings and subheadings have no periods. Subheadings should be no longer than one sentence in length.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <h3 style={{fontSize: '1.25rem', marginBottom: '0.5rem'}}>Import subscribers</h3>
                    <p>Import manually, or drag a CSV file into the box</p>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <h3 style={{fontSize: '1.25rem', marginBottom: '0.5rem'}}>Import subscribers.</h3>
                    <p>Import manually, or drag a CSV file into the box.</p>
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Links</h2>
                <p>If a sentence ends with a link, don’t follow it with a period.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Import manually, or drag a CSV file into the box. <a href="#">Learn more</a>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Import manually, or drag a CSV file into the box. <a href="#">Learn more</a>.
                </UsagePanel>
            </div>
        </div>
    )
}

export {UIElements};
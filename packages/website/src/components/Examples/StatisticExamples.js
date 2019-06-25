import React from 'react';
import {Statistic} from '@cmds/statistic';
import {Spacing} from '@cmds/spacing';
import {Divider} from '@cmds/divider';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

const StatisticExamples = () => (
    <React.Fragment>
        <Spacing type="outside" size="large">
            <Spacing type="children" size="large">
                <p>The Statistic component displays a percentage by default, which can be turned off to show a whole number value instead.</p>
                <div className="cmds-grid">
                    <div className="cmds-grid-3">
                        <Statistic
                            id="type"
                            label="Subscribe rate"
                        />
                    </div>
                    <div className="cmds-grid-3">
                        <Statistic
                            id="empty-state"
                            isEmpty={true}
                            label="Delivery rate"
                        />
                    </div>
                    <div className="cmds-grid-3">
                        <Statistic
                            id="percentage-value"
                            label="Delivery rate"
                            value={34.312}
                        />
                    </div>
                    <div className="cmds-grid-3">
                        <Statistic
                            id="whole-number-value"
                            isValuePercentage={false}
                            label="Emails sent"
                            value={354855.9999}
                        />
                    </div>
                </div>
                <CodeBlock>
{`<Statistic
    id="subscribe"
    label="Subscribe rate"
/>

<Statistic
    id="empty-state"
    isEmpty={true}
    label="Delivery rate"
/>

<Statistic
    id="percentage-value"
    label="Delivery rate"
    value={34.312}
/>

<Statistic
    id="whole-number-value"
    isValuePercentage={false}
    label="Emails sent"
    value={354855.9999}
/>`}
                </CodeBlock>
                <h3 className="doc-h3">With supplementary label and label description</h3>
                <p>The label description will appear in a tooltip when the label is hovered over. The supplementary label appears under the value.</p>
                <Statistic
                    id="label-desc"
                    isValuePercentage={true}
                    label="Emails sent"
                    labelDescription="The number of emails that were successfully sent"
                    supplementaryLabel="emails"
                    supplementaryValue={489}
                    value={22}
                />
                <CodeBlock>
{`<Statistic
    id="label-desc"
    isValuePercentage={true}
    label="Emails sent"
    labelDescription="The number of emails that were successfully sent"
    supplementaryLabel="emails"
    supplementaryValue={489}
    value={22}
/>`}
                </CodeBlock>
                <h3 className="doc-h3">With Status badge</h3>
                <div className="cmds-grid">
                    <div className="cmds-grid-3">
                        <Statistic
                            id="status-badge-positive-reduction"
                            isValuePercentage={true}
                            label="Emails sent"
                            statusBadgeResult="reduction"
                            statusBadgeStatus="positive"
                            statusBadgeValue={8.49}
                            value={13.66}
                        />
                    </div>
                    <div className="cmds-grid-3">
                        <Statistic
                            id="status-badge-negative-reduction"
                            isValuePercentage={true}
                            label="Emails sent"
                            statusBadgeResult="reduction"
                            statusBadgeStatus="negative"
                            statusBadgeValue={1}
                            value={67}
                        />
                    </div>
                    <div className="cmds-grid-3">
                        <Statistic
                            id="status-badge-neutral"
                            isValuePercentage={true}
                            label="Emails sent"
                            statusBadgeResult="neutral"
                            statusBadgeStatus="neutral"
                            statusBadgeValue={0}
                            value={89.23}
                        />
                    </div>
                    <div className="cmds-grid-3">
                        <Statistic
                            id="status-badge-empty-state"
                            isValuePercentage={true}
                            label="Emails sent"
                            statusBadgeStatus="neutral"
                        />
                    </div>
                </div>
                <CodeBlock>
{`<Statistic
    id="status-badge-positive-reduction"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="reduction"
    statusBadgeStatus="positive"
    statusBadgeValue={8.49}
    value={13.66}
/>

<Statistic
    id="status-badge-negative-reduction"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="reduction"
    statusBadgeStatus="negative"
    statusBadgeValue={1}
    value={67}
/>

<Statistic
    id="status-badge-neutral"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="neutral"
    statusBadgeStatus="neutral"
    statusBadgeValue={0}
    value={89.23}
/>

<Statistic
    id="status-badge-empty-state"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeStatus="neutral"
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {StatisticExamples};

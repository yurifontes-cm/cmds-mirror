import React from 'react';
import {Statistic} from '@cmds/statistic';
import {CodeBlockExample} from '~components/CodeBlock';

const StatisticExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Statistic
    id="type"
    label="Type of statistic"
/>`}
            id="statistic-default"
            title="Default"
        >
            <Statistic
                id="type"
                label="Type of statistic"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="empty-state"
    isEmpty={true}
    label="Delivery rate"
/>`}
            id="statistic-empty-state"
            title="Empty state"
        >
            <Statistic
                id="empty-state"
                isEmpty={true}
                label="Delivery rate"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="whole-number-empty-value"
    isValuePercentage={false}
    label="Emails sent"
/>`}
            id="statistic-whole-number-empty-value"
            title="Whole number empty value"
        >
            <Statistic
                id="whole-number-empty-value"
                isValuePercentage={false}
                label="Emails sent"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="percentage-value"
    label="Delivery rate"
    value={34.312}
/>`}
            id="statistic-percentage-value"
            title="Percentage value"
        >
            <Statistic
                id="percentage-value"
                label="Delivery rate"
                value={34.312}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="whole-number-value"
    isValuePercentage={false}
    label="Emails sent"
    value={354855.9999}
/>`}
            id="statistic-whole-number-value"
            title="Whole number value"
        >
            <Statistic
                id="whole-number-value"
                isValuePercentage={false}
                label="Emails sent"
                value={354855.9999}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="supp-label-empty-value"
    isValuePercentage={true}
    label="Emails sent"
    supplementaryLabel="emails"
/>`}
            id="statistic-supplementary-label-empty-value"
            title="Supplementary label empty value"
        >
            <Statistic
                id="supp-label-empty-value"
                isValuePercentage={true}
                label="Emails sent"
                supplementaryLabel="emails"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="supp-label"
    isValuePercentage={true}
    label="Emails sent"
    supplementaryLabel="emails"
    supplementaryValue={489}
    value={22}
/>`}
            id="statistic-supplementary-label"
            title="Supplementary label"
        >
            <Statistic
                id="supp-label"
                isValuePercentage={true}
                label="Emails sent"
                supplementaryLabel="emails"
                supplementaryValue={489}
                value={22}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="label-desc"
    isValuePercentage={true}
    label="Emails sent"
    labelDescription="The number of emails that were successfully sent"
    supplementaryLabel="emails"
    supplementaryValue={489}
    value={22}
/>`}
            id="statistic-supplementary-label-description"
            title="With label description (in Tooltip)"
        >
            <Statistic
                id="label-desc"
                isValuePercentage={true}
                label="Emails sent"
                labelDescription="The number of emails that were successfully sent"
                supplementaryLabel="emails"
                supplementaryValue={489}
                value={22}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="status-badge-positive-reduction"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="reduction"
    statusBadgeStatus="positive"
    statusBadgeValue={8.49}
    value={13.66}
/>`}
            id="statistic-status-badge-positive-reduction"
            title="With Status badge (positive reduction)"
        >
            <Statistic
                id="status-badge-positive-reduction"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={8.49}
                value={13.66}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="status-badge-positive-growth"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="growth"
    statusBadgeStatus="positive"
    statusBadgeValue={2.76}
    value={98.567}
/>`}
            id="statistic-status-badge-positive-growth"
            title="With Status badge (positive growth)"
        >
            <Statistic
                id="status-badge-positive-growth"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeResult="growth"
                statusBadgeStatus="positive"
                statusBadgeValue={2.76}
                value={98.567}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="status-badge-negative-reduction"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="reduction"
    statusBadgeStatus="negative"
    statusBadgeValue={1}
    value={67}
/>`}
            id="statistic-status-badge-negative-reduction"
            title="With Status badge (negative reduction)"
        >
            <Statistic
                id="status-badge-negative-reduction"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeResult="reduction"
                statusBadgeStatus="negative"
                statusBadgeValue={1}
                value={67}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="status-badge-negative-growth"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="growth"
    statusBadgeStatus="negative"
    statusBadgeValue={4}
    value={21}
/>`}
            id="statistic-status-badge-negative-growth"
            title="With Status badge (negative growth)"
        >
            <Statistic
                id="status-badge-negative-growth"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeResult="growth"
                statusBadgeStatus="negative"
                statusBadgeValue={4}
                value={21}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="status-badge-neutral"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="neutral"
    statusBadgeStatus="neutral"
    statusBadgeValue={0}
    value={89.23}
/>`}
            id="statistic-status-badge-neutral"
            title="With Status badge (neutral)"
        >
            <Statistic
                id="status-badge-neutral"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeResult="neutral"
                statusBadgeStatus="neutral"
                statusBadgeValue={0}
                value={89.23}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Statistic
    id="status-badge-empty-state"
    label="Emails sent"
    isValuePercentage={true}
    statusBadgeStatus="neutral"
/>`}
            id="statistic-status-badge-empty-state"
            title="With Status badge empty state"
        >
            <Statistic
                id="status-badge-empty-state"
                isValuePercentage={true}
                label="Emails sent"
                statusBadgeStatus="neutral"
            />
        </CodeBlockExample>
    </React.Fragment>
);

export {StatisticExamples};

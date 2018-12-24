import React from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {CodeBlockExample} from '~components/CodeBlock';
/* eslint-disable max-len */
const ActivityGaugeExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<ActivityGauge
    heading="Heading text"
    id="unique-id"
/>`}
            id="activitygauge-default"
            title="Default"
        >
            <ActivityGauge
                heading="Heading text"
                id="unique-id"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<ActivityGauge
    comparisonPercentage={40}
    comparisonValue={160009}
    periodOfTime="30 days"
    heading="New subscribers"
    id="new-subscribers"
    statusBadgeResult="reduction"
    statusBadgeStatus="positive"
    statusBadgeValue={4.99}
    value={156608}
    valuePercentage={50}
/>`}
            id="activitygauge-pos-red"
            title="Positive reduction"
        >
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                heading="New subscribers"
                id="new-subscribers"
                periodOfTime="30 days"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<ActivityGauge
    comparisonPercentage={95}
    comparisonValue={467}
    periodOfTime="120 days"
    heading="Emails opened"
    id="emails-opened"
    statusBadgeResult="growth"
    statusBadgeStatus="negative"
    statusBadgeValue={39}
    value={34567890}
    valuePercentage={99}
/>`}
            id="activitygauge-neg-growth"
            title="Negative growth"
        >
            <ActivityGauge
                comparisonPercentage={95}
                comparisonValue={467}
                heading="Emails opened"
                id="emails-opened"
                periodOfTime="120 days"
                statusBadgeResult="growth"
                statusBadgeStatus="negative"
                statusBadgeValue={39}
                value={34567890}
                valuePercentage={99}
            />
        </CodeBlockExample>
    </React.Fragment>
);

export {ActivityGaugeExamples};

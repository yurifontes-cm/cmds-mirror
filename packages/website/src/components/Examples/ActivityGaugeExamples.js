import React from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const ActivityGaugeExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical" size="small">
            <Spacing type="children" size="large">
                <div className="cmds-grid">
                    <div className="cmds-grid-4">
                        <ActivityGauge
                            heading="Heading text"
                            id="unique-id"
                        />
                    </div>
                    <div className="cmds-grid-4">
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
                    </div>
                    <div className="cmds-grid-4">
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
                    </div>
                </div>
                <CodeBlock>
{`<ActivityGauge
    heading="Heading text"
    id="unique-id"
/>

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
/>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {ActivityGaugeExamples};

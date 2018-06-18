import React from 'react';
import {ActivityGauge} from '@cmds/activity-gauge';
import {CodeBlock} from '~components/CodeBlock';
/* eslint-disable max-len */
const ActivityGaugeExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="activity-gauge-default"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="activity-gauge-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ActivityGauge
    heading="Heading text"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <ActivityGauge
                    heading="Heading text"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="activity-gauge-positive-reduction"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Positive reduction</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="activity-gauge-positive-reduction">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ActivityGauge
    comparisonPercentage={40}
    comparisonValue={160009}
    periodOfTime="30 days"
    heading="New subscribers"
    id="default"
    statusBadgeResult="reduction"
    statusBadgeStatus="positive"
    statusBadgeValue={4.99}
    value={156608}
    valuePercentage={50}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <ActivityGauge
                    comparisonPercentage={40}
                    comparisonValue={160009}
                    heading="New subscribers"
                    id="default"
                    periodOfTime="30 days"
                    statusBadgeResult="reduction"
                    statusBadgeStatus="positive"
                    statusBadgeValue={4.99}
                    value={156608}
                    valuePercentage={50}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="activity-gauge-negative-growth"
                    type="checkbox" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Negative growth</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="activity-gauge-negative-growth">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<ActivityGauge
    comparisonPercentage={95}
    comparisonValue={467}
    periodOfTime="120 days"
    heading="Emails opened"
    id="negative-growth"
    statusBadgeResult="growth"
    statusBadgeStatus="negative"
    statusBadgeValue={39}
    value={34567890}
    valuePercentage={99}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <ActivityGauge
                    comparisonPercentage={95}
                    comparisonValue={467}
                    heading="Emails opened"
                    id="negative-growth"
                    periodOfTime="120 days"
                    statusBadgeResult="growth"
                    statusBadgeStatus="negative"
                    statusBadgeValue={39}
                    value={34567890}
                    valuePercentage={99}
                />
            </div>
        </div>
    </React.Fragment>
);

export {ActivityGaugeExamples};

import React from 'react';
import {Statistic} from '@cmds/statistic';
import {CodeBlock} from '~components/CodeBlock';

const StatisticExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-default"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-default"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="type"
    label="Type of statistic"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="type"
                    label="Type of statistic"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-empty-state"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Empty state</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-empty-state"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="empty-state"
    isEmpty={true}
    label="Delivery rate"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="empty-state"
                    isEmpty={true}
                    label="Delivery rate"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-whole-number-empty-value"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Whole number empty value</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-whole-number-empty-value"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="whole-number-empty-value"
    isValuePercentage={false}
    label="Emails sent"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="whole-number-empty-value"
                    isValuePercentage={false}
                    label="Emails sent"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-percentage-value"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Percentage value</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-percentage-value"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="percentage-value"
    label="Delivery rate"
    value={34.312}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="percentage-value"
                    label="Delivery rate"
                    value={34.312}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-whole-number-value"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Whole number value</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-whole-number-value"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="whole-number-value"
    isValuePercentage={false}
    label="Emails sent"
    value={354855.9999}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="whole-number-value"
                    isValuePercentage={false}
                    label="Emails sent"
                    value={354855.9999}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-supplementary-label-empty-value"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Supplementary label empty value</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-supplementary-label-empty-value"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="supp-label-empty-value"
    isValuePercentage={true}
    label="Emails sent"
    supplementaryLabel="emails"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="supp-label-empty-value"
                    isValuePercentage={true}
                    label="Emails sent"
                    supplementaryLabel="emails"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-supplementary-label"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Supplementary label</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-supplementary-label"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="supp-label"
    isValuePercentage={true}
    label="Emails sent"
    supplementaryLabel="emails"
    supplementaryValue={489}
    value={22}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="supp-label"
                    isValuePercentage={true}
                    label="Emails sent"
                    supplementaryLabel="emails"
                    supplementaryValue={489}
                    value={22}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-supplementary-label-description"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With label description (in Tooltip)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-supplementary-label-description"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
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
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="label-desc"
                    isValuePercentage={true}
                    label="Emails sent"
                    labelDescription="The number of emails that were successfully sent"
                    supplementaryLabel="emails"
                    supplementaryValue={489}
                    value={22}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-status-badge-positive-reduction"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (positive reduction)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-status-badge-positive-reduction"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="status-badge-positive-reduction"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="reduction"
    statusBadgeStatus="positive"
    statusBadgeValue={8.49}
    value={13.66}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-status-badge-positive-growth"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (positive growth)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-status-badge-positive-growth"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="status-badge-positive-growth"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="growth"
    statusBadgeStatus="positive"
    statusBadgeValue={2.76}
    value={98.567}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="status-badge-positive-growth"
                    isValuePercentage={true}
                    label="Emails sent"
                    statusBadgeResult="growth"
                    statusBadgeStatus="positive"
                    statusBadgeValue={2.76}
                    value={98.567}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-status-badge-negative-reduction"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (negative reduction)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-status-badge-negative-reduction"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="status-badge-negative-reduction"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="reduction"
    statusBadgeStatus="negative"
    statusBadgeValue={1}
    value={67}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-status-badge-negative-growth"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (negative growth)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-status-badge-negative-growth"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="status-badge-negative-growth"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="growth"
    statusBadgeStatus="negative"
    statusBadgeValue={4}
    value={21}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="status-badge-negative-growth"
                    isValuePercentage={true}
                    label="Emails sent"
                    statusBadgeResult="growth"
                    statusBadgeStatus="negative"
                    statusBadgeValue={4}
                    value={21}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-status-badge-neutral"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (neutral)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-status-badge-neutral"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="status-badge-neutral"
    isValuePercentage={true}
    label="Emails sent"
    statusBadgeResult="neutral"
    statusBadgeStatus="neutral"
    statusBadgeValue={0}
    value={89.23}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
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
        </div>
        <div>
            <div className="doc-o-container">
                <input className="c-codeblock-action"
                    id="statistic-status-badge-empty-state"
                    type="checkbox"
                />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge empty state</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger"
                            htmlFor="statistic-status-badge-empty-state"
                        >
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    id="status-badge-empty-state"
    label="Emails sent"
    isValuePercentage={true}
    statusBadgeStatus="neutral"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    id="status-badge-empty-state"
                    isValuePercentage={true}
                    label="Emails sent"
                    statusBadgeStatus="neutral"
                />
            </div>
        </div>
    </React.Fragment>
);

export {StatisticExamples};

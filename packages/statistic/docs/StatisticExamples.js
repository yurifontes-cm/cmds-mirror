import React from 'react';
import {Statistic} from '../../statistic/src';
import {CodeBlock} from '../../website/src/components/CodeBlock';

const StatisticExamples = () => (
    <React.Fragment>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-default" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Default</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-default">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Type of statistic"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Type of statistic"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-whole-number-empty-state" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Whole number empty state</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-whole-number-empty-state">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={false}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    isValuePercentage={false}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-percentage-value" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Percentage value</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-percentage-value">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Delivery rate"
    value={34.312}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Delivery rate"
                    value={34.312}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-whole-number-value" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Whole number value</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-whole-number-value">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={false}
    value={354855.9999}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    isValuePercentage={false}
                    value={354855.9999}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-supplementary-label-empty" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Supplementary label empty state</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-supplementary-label-empty">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
    supplementaryLabel="emails"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    isValuePercentage={true}
                    supplementaryLabel="emails"
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-supplementary-label" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">Supplementary label</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-supplementary-label">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
    supplementaryLabel="emails"
    supplementaryValue={489}
    value={22}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    isValuePercentage={true}
                    supplementaryLabel="emails"
                    supplementaryValue={489}
                    value={22}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-supplementary-label" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With label description (in Tooltip)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-supplementary-label">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    labelDescription="The number of emails that were successfully sent"
    isValuePercentage={true}
    supplementaryLabel="emails"
    supplementaryValue={489}
    value={22}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    labelDescription="The number of emails that were successfully sent"
                    isValuePercentage={true}
                    supplementaryLabel="emails"
                    supplementaryValue={489}
                    value={22}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-status-badge-positive-reduction" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (positive reduction)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-status-badge-positive-reduction">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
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
                    label="Emails sent"
                    isValuePercentage={true}
                    statusBadgeResult="reduction"
                    statusBadgeStatus="positive"
                    statusBadgeValue={8.49}
                    value={13.66}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-status-badge-positive-growth" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (positive growth)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-status-badge-positive-growth">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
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
                    label="Emails sent"
                    isValuePercentage={true}
                    statusBadgeResult="growth"
                    statusBadgeStatus="positive"
                    statusBadgeValue={2.76}
                    value={98.567}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-status-badge-negative-reduction" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (negative reduction)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-status-badge-negative-reduction">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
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
                    label="Emails sent"
                    isValuePercentage={true}
                    statusBadgeResult="reduction"
                    statusBadgeStatus="negative"
                    statusBadgeValue={1}
                    value={67}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-status-badge-negative-growth" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (negative growth)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-status-badge-negative-growth">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
    statusBadgeResult="reduction"
    statusBadgeStatus="positive"
    statusBadgeValue={4}
    value={21}
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    isValuePercentage={true}
                    statusBadgeResult="reduction"
                    statusBadgeStatus="positive"
                    statusBadgeValue={4}
                    value={21}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-status-badge-neutral" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (empty)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-status-badge-neutral">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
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
                    label="Emails sent"
                    isValuePercentage={true}
                    statusBadgeResult="neutral"
                    statusBadgeStatus="neutral"
                    statusBadgeValue={0}
                    value={89.23}
                />
            </div>
        </div>
        <div>
            <div className="doc-o-container">
                <input type="checkbox" className="c-codeblock-action" id="statistic-status-badge-empty" />
                <div className="cmds-grid cmds-grid--v-center">
                    <h3 className="doc-h3">With Status badge (empty)</h3>
                    <div className="cmds-grid--split">
                        <label className="c-codeblock-trigger" htmlFor="statistic-status-badge-empty">
                            ＜<span>⁄</span>＞
                        </label>
                    </div>
                </div>
                <div className="c-codeblock-target">
                    <CodeBlock>
                        {`<Statistic
    label="Emails sent"
    isValuePercentage={true}
    statusBadgeStatus="neutral"
/>`}
                    </CodeBlock>
                </div>
            </div>
            <div className="cmds-grid--doc">
                <Statistic
                    label="Emails sent"
                    isValuePercentage={true}
                    statusBadgeStatus="neutral"
                />
            </div>
        </div>
    </React.Fragment>
);

export {StatisticExamples};

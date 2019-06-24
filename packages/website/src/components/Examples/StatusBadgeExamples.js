import React from 'react';
import {StatusBadge} from '@cmds/status-badge';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

const StatusBadgeExamples = () => (
    <React.Fragment>
        <Spacing type="children" size="large">
        <p>See props table for details on all available configurations.</p>
            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h">
                <div className="cmds-grid__item">
                    <StatusBadge id="default" />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        badgeValue={0.0}
                        id="neutral"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        id="positive-growth"
                        result="growth"
                        status="positive"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        id="positive-reduction"
                        result="reduction"
                        status="positive"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        badgeValue={16.4}
                        id="positive-growth-value"
                        result="growth"
                        status="positive"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        badgeValue={32.99}
                        id="positive-reduction-value"
                        result="reduction"
                        status="positive"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        id="negative-growth"
                        result="growth"
                        status="negative"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        id="negative-reduction"
                        result="reduction"
                        status="negative"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        badgeValue={24.6}
                        id="negative-growth-value"
                        result="growth"
                        status="negative"
                    />
                </div>
                <div className="cmds-grid__item">
                    <StatusBadge
                        badgeValue={8.6}
                        id="negative-reduction-value"
                        result="reduction"
                        status="negative"
                    />
                </div>
            </div>
            <CodeBlock>
{`<StatusBadge id="default" />

<StatusBadge
    badgeValue={0.0}
    id="neutral"
/>

<StatusBadge
    id="positive-growth"
    result="growth"
    status="positive"
/>

<StatusBadge
    id="positive-reduction"
    result="reduction"
    status="positive"
/>

<StatusBadge
    badgeValue={16.4}
    id="positive-growth-value"
    result="growth"
    status="positive"
/>

<StatusBadge
    badgeValue={32.99}
    id="positive-reduction-value"
    result="reduction"
    status="positive"
/>

<StatusBadge
    id="negative-growth"
    result="growth"
    status="negative"
/>

<StatusBadge
    id="negative-reduction"
    result="reduction"
    status="negative"
/>

<StatusBadge
    badgeValue={24.6}
    id="negative-growth-value"
    result="growth"
    status="negative"
/>

<StatusBadge
    badgeValue={8.6}
    id="negative-reduction-value"
    result="reduction"
    status="negative"
/>`}
            </CodeBlock>
            <h3 className="doc-h3">Change tooltip position (on empty <code>badgeValue</code> only)</h3>
            <StatusBadge
                id="custom-tooltip-position"
                tooltipPosition="top-center"
            />
            <CodeBlock>
{`<StatusBadge
    id="custom-tooltip-position"
    tooltipPosition="top-center"
/>`}
            </CodeBlock>
        </Spacing>
    </React.Fragment>
);

export {StatusBadgeExamples};

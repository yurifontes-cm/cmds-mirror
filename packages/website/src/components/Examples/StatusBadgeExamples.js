import React from 'react';
import {StatusBadge} from '@cmds/status-badge';
import {CodeBlockExample} from '~components/CodeBlock';

const StatusBadgeExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<StatusBadge id="default" />`}
            id="statusbadge-default"
            title="Default"
        >
            <StatusBadge id="default" />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    badgeValue={0.0}
    id="neutral"
/>`}
            id="statusbadge-neutral"
            title="Neutral with value"
        >
            <StatusBadge
                badgeValue={0.0}
                id="neutral"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    id="positive-growth"
    result="growth"
    status="positive"
/>`}
            id="statusbadge-positive-growth"
            title="Positive growth"
        >
            <StatusBadge
                id="positive-growth"
                result="growth"
                status="positive"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    id="positive-reduction"
    result="reduction"
    status="positive"
/>`}
            id="statusbadge-positive-reduction"
            title="Positive reduction"
        >
            <StatusBadge
                id="positive-reduction"
                result="reduction"
                status="positive"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    badgeValue={16.4}
    id="positive-growth-value"
    result="growth"
    status="positive"
/>`}
            id="statusbadge-positive-growth-value"
            title="Positive with growth value"
        >
            <StatusBadge
                badgeValue={16.4}
                id="positive-growth-value"
                result="growth"
                status="positive"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    badgeValue={32.99}
    id="positive-reduction-value"
    result="reduction"
    status="positive"
/>`}
            id="statusbadge-positive-reduction-value"
            title="Positive with reduction value"
        >
            <StatusBadge
                badgeValue={32.99}
                id="positive-reduction-value"
                result="reduction"
                status="positive"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    id="negative-growth"
    result="growth"
    status="negative"
/>`}
            id="statusbadge-negative-growth"
            title="Negative growth"
        >
            <StatusBadge
                id="negative-growth"
                result="growth"
                status="negative"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    id="negative-reduction"
    result="reduction"
    status="negative"
/>`}
            id="statusbadge-negative-reduction"
            title="Negative reduction"
        >
            <StatusBadge
                id="negative-reduction"
                result="reduction"
                status="negative"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    badgeValue={24.6}
    id="negative-growth-value"
    result="growth"
    status="negative"
/>`}
            id="statusbadge-negative-growth-value"
            title="Negative with growth value"
        >
            <StatusBadge
                badgeValue={24.6}
                id="negative-growth-value"
                result="growth"
                status="negative"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    id="negative-reduction-value"
    badgeValue={8.6}
    result="reduction"
    status="negative"
/>`}
            id="statusbadge-negative-reduction-value"
            title="Negative with reduction value"
        >
            <StatusBadge
                badgeValue={8.6}
                id="negative-reduction-value"
                result="reduction"
                status="negative"
            />
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<StatusBadge
    id="custom-tooltip-position"
    tooltipPosition="top-center"
/>`}
            id="statusbadge-tooltip-position"
            title="Tooltip position specified"
        >
            <StatusBadge
                id="custom-tooltip-position"
                tooltipPosition="top-center"
            />
        </CodeBlockExample>

    </React.Fragment>
);

export {StatusBadgeExamples};

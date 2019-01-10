import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { StatusBadge } from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const BadgeWrapper = ({ children }) => (
    <div style={{ height: '24px', lineHeight: '1' }}>{children}</div>
);

const defaultEmpty = () => (
    <div
        style={{
            margin: '5rem'
        }}>
        <BadgeWrapper>
            <StatusBadge id="default" />
        </BadgeWrapper>
    </div>
);

const neutral = () => (
    <BadgeWrapper>
        <StatusBadge badgeValue={0}
id="neutral-value" />
    </BadgeWrapper>
);

const posGrowth = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth"
result="growth"
status="positive" />
    </BadgeWrapper>
);

const posReduction = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-reduction"
result="reduction"
status="positive" />
    </BadgeWrapper>
);

const posGrowthValue = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-growth-value"
result="growth"
status="positive"
badgeValue={3.999} />
    </BadgeWrapper>
);

const posReductionValue = () => (
    <BadgeWrapper>
        <StatusBadge id="positive-reduction-value"
result="reduction"
status="positive"
badgeValue={3.5} />
    </BadgeWrapper>
);

const negGrowth = () => (
    <BadgeWrapper>
        <StatusBadge id="negative-growth"
result="growth"
status="negative" />
    </BadgeWrapper>
);

const negReduction = () => (
    <BadgeWrapper>
        <StatusBadge id="negative-reduction"
result="reduction"
status="negative" />
    </BadgeWrapper>
);

const negGrowthValue = () => (
    <BadgeWrapper>
        <StatusBadge id="negative-growth-value"
result="growth"
status="negative"
badgeValue={50.3} />
    </BadgeWrapper>
);

const negReductionValue = () => (
    <BadgeWrapper>
        <StatusBadge id="negative-reduction-value"
result="reduction"
status="negative"
badgeValue={50.3} />
    </BadgeWrapper>
);

const tooltipPos = () => (
    <div
        style={{
            margin: '5rem'
        }}>
        <BadgeWrapper>
            <StatusBadge id="tooltip-position"
tooltipPosition="top-center" />
        </BadgeWrapper>
    </div>
);

const examples = [
    {
        name: 'Default',
        component: defaultEmpty
    },
    {
        name: 'Neutral',
        component: neutral
    },
    {
        name: 'Positive with growth',
        component: posGrowth
    },
    {
        name: 'Positive with reduction',
        component: posReduction
    },
    {
        name: 'Positive with growth value',
        component: posGrowthValue
    },
    {
        name: 'Positive with reduction value',
        component: posReductionValue
    },
    {
        name: 'Negative with growth',
        component: negGrowth
    },
    {
        name: 'Negative with reduction',
        component: negReduction
    },
    {
        name: 'Negative with growth value',
        component: negGrowthValue
    },
    {
        name: 'Negative with reduction value',
        component: negReductionValue
    },
    {
        name: 'Change tooltip position – when there is no value',
        component: tooltipPos
    }
];

export { Preview };

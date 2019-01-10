import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';

import {Statistic} from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const defaultStatistic = () => (
    <Statistic
        id="type"
        label="Type of statistic"
    />
);

const emptyState = () => (
    <Statistic
        id="empty-state"
        isEmpty={true}
        label="Emails sent"
    />
);

const wholeNumberEmpty = () => (
    <Statistic
        id="empty-value"
        isValuePercentage={false}
        label="Emails sent"
    />
);

const percentageValue = () => (
    <Statistic
        id="percentage-value"
        label="Delivery rate"
        value={34.312}
    />
);

const wholeNumberValue = () => (
    <Statistic
        id="whole-number-value"
        isValuePercentage={false}
        label="Emails sent"
        value={354855.9999}
    />
);

const suppLabelEmpty = () => (
    <Statistic
        id="supp-label-empty-value"
        isValuePercentage={true}
        label="Emails sent"
        supplementaryLabel="emails"
    />
);

const suppLabel = () => (
    <Statistic
        id="supp-label"
        isValuePercentage={true}
        label="Emails sent"
        supplementaryLabel="emails"
        supplementaryValue={489}
        value={22}
    />
);

const labelDesc = () => (
    <div
        style={{
            margin: '15rem'
        }}>
        <Statistic
            id="label-desc"
            isValuePercentage={true}
            label="Emails sent"
            labelDescription="ok cool"
            supplementaryLabel="emails"
            supplementaryValue={489}
            value={22}
        />
    </div>
);

const statusBadgePosReduction = () => (
    <Statistic
        id="status-badge-positive-reduction"
        isValuePercentage={true}
        label="Emails sent"
        statusBadgeResult="reduction"
        statusBadgeStatus="positive"
        statusBadgeValue={8.49}
        value={13.66}
    />
);

const statusBadgePosGrowth = () => (
    <Statistic
        id="status-badge-positive-growth"
        isValuePercentage={true}
        label="Emails sent"
        statusBadgeResult="growth"
        statusBadgeStatus="positive"
        statusBadgeValue={2.76}
        value={98.567}
    />
);

const statusBadgeNegReduction = () => (
    <Statistic
        id="status-badge-negative-reduction"
        isValuePercentage={true}
        label="Emails sent"
        statusBadgeResult="reduction"
        statusBadgeStatus="negative"
        statusBadgeValue={1}
        value={67}
    />
);

const statusBadgeNegGrowth = () => (
    <Statistic
        id="status-badge-negative-growth"
        isValuePercentage={true}
        label="Emails sent"
        statusBadgeResult="growth"
        statusBadgeStatus="negative"
        statusBadgeValue={4}
        value={21}
    />
);

const statusBadgeNeutral = () => (
    <Statistic
        id="status-badge-neutral"
        isValuePercentage={true}
        label="Emails sent"
        statusBadgeStatus="neutral"
        statusBadgeValue={0}
        value={89.23}
    />
);

const statusBadgeEmpty = () => (
    <Statistic
        id="status-badge-empty-value"
        isValuePercentage={true}
        label="Emails sent"
        statusBadgeStatus="neutral"
    />
);

const examples = [
    {
        name: 'Default',
        component: defaultStatistic
    },
    {
        name: 'Empty state',
        component: emptyState
    },
    {
        name: 'Whole number empty value',
        component: wholeNumberEmpty
    },
    {
        name: 'Percentage value',
        component: percentageValue
    },
    {
        name: 'Whole number value',
        component: wholeNumberValue
    },
    {
        name: 'Supplementary label empty value',
        component: suppLabelEmpty
    },
    {
        name: 'Supplementary label',
        component: suppLabel
    },
    {
        name: 'Label description',
        component: labelDesc
    },
    {
        name: 'With Status badge positive reduction',
        component: statusBadgePosReduction
    },
    {
        name: 'With Status badge positive growth',
        component: statusBadgePosGrowth
    },
    {
        name: 'With Status badge negative reduction',
        component: statusBadgeNegReduction
    },
    {
        name: 'With Status badge negative growth',
        component: statusBadgeNegGrowth
    },
    {
        name: 'With Status badge neutral',
        component: statusBadgeNeutral
    },
    {
        name: 'With Status empty',
        component: statusBadgeEmpty
    }
];

export { Preview };

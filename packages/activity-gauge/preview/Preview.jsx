import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { ActivityGauge } from '../src';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const defaultComponent = () => <ActivityGauge heading="Heading text" />;
const positiveReduction = () => (
    <ActivityGauge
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
    />
);

const negativeGrowth = () => (
    <ActivityGauge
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
    />
);

const smallNumber = () => (
    <ActivityGauge
        comparisonPercentage={0}
        comparisonValue={0}
        periodOfTime="30 days"
        heading="New subscribers"
        id="default"
        statusBadgeResult="reduction"
        statusBadgeStatus="positive"
        statusBadgeValue={0}
        value={140086}
        valuePercentage={0.17700655912117125}
    />
);

const examples = [
    {
        name: 'Default',
        component: defaultComponent
    },
    {
        name: 'Positive reduction',
        component: positiveReduction
    },
    {
        name: 'Negative growth',
        component: negativeGrowth
    },
    {
        name: 'Small number',
        component: smallNumber
    }
];

export { Preview };

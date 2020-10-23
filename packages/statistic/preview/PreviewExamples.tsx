import React, {Component} from 'react';

import {Statistic} from '../src';

import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';


const numberWithCommas = (num: number) => Number(num).toLocaleString();

const convertToDecimal = (num: number, decCount: number = 0) => {
    return Number(num.toFixed(decCount));
};

const defaultStatistic = () => <Statistic id="type" label="Type of statistic" />;

const emptyState = () => <Statistic id="empty-state" isEmpty={true} label="Emails sent" />;

const wholeNumberEmpty = () => <Statistic id="empty-value" isValuePercentage={false} label="Emails sent" />;

const percentageValue = () => <Statistic id="percentage-value" label="Delivery rate" value={34.312} />;

const wholeNumberValue = () => <Statistic id="whole-number-value" isValuePercentage={false} label="Emails sent" value={354855.9999} />;

const suppLabelEmpty = () => (
    <Statistic id="supp-label-empty-value" isValuePercentage={true} label="Emails sent" supplementaryLabel="emails" />
);

const suppLabel = () => (
    <Statistic
        id="supp-label"
        isValuePercentage={true}
        label="Emails sent"
        supplementaryText={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
        value={22}
    />
);

const labelDesc = () => (
    <div
        style={{
            margin: '15rem'
        }}
    >
        <Statistic
            id="label-desc"
            isValuePercentage={true}
            label={
                <Tooltip
                    id="label-desc"
                    tooltipTriggerSlot="Emails sent"
                    tooltipSlot="ok cool"
                    position="top-center"
                />
            }
            labelDescription="ok cool"
            supplementaryText={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
            value={22}
        />
    </div>
);

const statusBadgePosReduction = () => (
    <Statistic
        connectRight={
            <StatusBadge
                badgeValue={8.49}
                result="reduction"
                status="positive"
            />
        }
        id="status-badge-positive-reduction"
        isValuePercentage={true}
        label="Emails sent"
        value={13.66}
    />
);

const statusBadgePosGrowth = () => (
    <Statistic
        connectRight={
            <StatusBadge
                badgeValue={2.76}
                result="growth"
                status="positive"
            />
        }
        id="status-badge-positive-growth"
        isValuePercentage={true}
        label="Emails sent"
        value={98.567}
    />
);

const statusBadgeNegReduction = () => (
    <Statistic
        connectRight={
            <StatusBadge
                badgeValue={1}
                result="reduction"
                status="negative"
            />
        }
        id="status-badge-negative-reduction"
        isValuePercentage={true}
        label="Emails sent"
        value={67}
    />
);

const statusBadgeNegGrowth = () => (
    <Statistic
        connectRight={
            <StatusBadge
                badgeValue={4}
                result="growth"
                status="negative"
            />
        }
        id="status-badge-negative-growth"
        isValuePercentage={true}
        label="Emails sent"
        value={21}
    />
);

const statusBadgeNeutral = () => (
    <Statistic
        connectRight={
            <StatusBadge
                badgeValue={0}
                status="neutral"
            />
        }
        id="status-badge-neutral"
        isValuePercentage={true}
        label="Emails sent"
        value={89.23}
    />
);

const statusBadgeEmpty = () => (
    <Statistic
        connectRight={
            <StatusBadge
                status="neutral"
            />
        }
        id="status-badge-empty-value"
        isValuePercentage={true}
        label="Emails sent"
    />
);

const statusBadgeZero = () => (
    <Statistic
        connectRight={
            <StatusBadge
                badgeValue={0}
                status="neutral"
            />
        }
        id="status-badge-neutral"
        isValuePercentage={true}
        label="Emails sent"
        value={0}
    />
);

const examples = [
    {
        name: 'Default',
        component: defaultStatistic
    },
    {
        name: 'Zero',
        component: statusBadgeZero,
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

export {examples};

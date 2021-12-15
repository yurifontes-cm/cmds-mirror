import React, {Component} from 'react';

import {Statistic} from '../src';

import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';


const numberWithCommas = (num: number) => Number(num).toLocaleString();

const convertToDecimal = (num: number, decCount: number = 0) => {
    return Number(num.toFixed(decCount));
};

const defaultStatistic = () => <Statistic id="type" title="Type of statistic" />;

const wholeNumberEmpty = () => <Statistic id="empty-value" isValuePercentage={false} title="Emails sent" />;

const statusBadgePosReduction = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="pos-reduction"
                data={{value: 8.49, result: 'reduction', status: 'positive'}}
            />
        }
        id="status-badge-positive-reduction"
        isValuePercentage={true}
        title="Emails sent"
        value={13.66}
    />
);

const statusBadgePosGrowth = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="pos-growth"
                data={{value: 2.76, result: 'growth', status: 'positive'}}
            />
        }
        id="status-badge-positive-growth"
        isValuePercentage={true}
        title="Emails sent"
        value={98.567}
    />
);

const statusBadgeNegReduction = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neg-reduction"
                data={{value: 1, result: 'reduction', status: 'negative'}}
            />
        }
        id="status-badge-negative-reduction"
        isValuePercentage={true}
        title="Emails sent"
        value={67}
    />
);

const statusBadgeNegGrowth = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neg-growth"
                data={{value: 4, result: 'growth', status: 'negative'}}
            />
        }
        id="status-badge-negative-growth"
        isValuePercentage={true}
        title="Emails sent"
        value={21}
    />
);

const statusBadgeNeutral = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neutral"
                data={{value: 0, status: 'neutral'}}
            />
        }
        id="status-badge-neutral"
        isValuePercentage={true}
        title="Emails sent"
        value={89.23}
    />
);

const statusBadgeEmpty = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="empty"
                data={{status: 'neutral'}}
            />
        }
        id="status-badge-empty-value"
        isValuePercentage={true}
        title="Emails sent"
    />
);

const statusBadgeZero = () => (
    <Statistic
        connectRight={
            <StatusBadge
                id="neutral"
                data={{value: 0, status: 'neutral'}}
            />
        }
        id="status-badge-neutral"
        isValuePercentage={true}
        title="Emails sent"
        value={0}
    />
);

export const staticExamples = [
    {
        name: 'Default',
        component: defaultStatistic,
    },
    {
        name: 'Zero',
        component: statusBadgeZero,
    },
    {
        name: 'Whole number empty value',
        component: wholeNumberEmpty,
    },
    {
        name: 'With Status badge positive reduction',
        component: statusBadgePosReduction,
    },
    {
        name: 'With Status badge positive growth',
        component: statusBadgePosGrowth,
    },
    {
        name: 'With Status badge negative reduction',
        component: statusBadgeNegReduction,
    },
    {
        name: 'With Status badge negative growth',
        component: statusBadgeNegGrowth,
    },
    {
        name: 'With Status badge neutral',
        component: statusBadgeNeutral,
    },
    {
        name: 'With Status empty',
        component: statusBadgeEmpty,
    },
];

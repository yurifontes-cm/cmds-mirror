import React, {Component} from 'react';
import moment from 'moment';
import {RangeDatePicker} from '../src';

const startDate = moment('2017-05-01');
const endDate = moment('2017-11-01');

function isSameDay(a, b) {
    if (!moment.isMoment(a) || !moment.isMoment(b)) {
        return false;
    }
    // Compare least significant, most likely to change units first
    // Moment's isSame clones moment inputs and is a tad slow
    return a.date() === b.date() && a.month() === b.month() && a.year() === b.year();
}

function isBeforeDay(a, b) {
    if (!moment.isMoment(a) || !moment.isMoment(b)) {
        return false;
    }

    const aYear = a.year();
    const aMonth = a.month();

    const bYear = b.year();
    const bMonth = b.month();

    const isSameYear = aYear === bYear;
    const isSameMonth = aMonth === bMonth;

    if (isSameYear && isSameMonth) {
        return a.date() < b.date();
    }
    if (isSameYear) {
        return aMonth < bMonth;
    }
    return aYear < bYear;
}

function isAfterDay(a, b) {
    if (!moment.isMoment(a) || !moment.isMoment(b)) {
        return false;
    }
    return !isBeforeDay(a, b) && !isSameDay(a, b);
}

function isInclusivelyBeforeDay(a, b) {
    if (!moment.isMoment(a) || !moment.isMoment(b)) {
        return false;
    }
    return !isAfterDay(a, b);
}

const isOutsideRange = day => !isInclusivelyBeforeDay(day, moment()) || isInclusivelyBeforeDay(day, moment().subtract(2, 'months'));
const blockFridays = day => moment.weekdays(day.weekday()) === 'Friday';

const today = moment();

const nextWeek = today.add(1, 'week');

const examples = [
    {
        name: 'Default',
        component: () => <RangeDatePicker />
    },
    {
        name: 'Set range',
        component: () => <RangeDatePicker initialEndDate={today} initialStartDate={nextWeek} onClose={() => {}} />
    },
    {
        name: 'Past dates',
        component: () => <RangeDatePicker isOutsideRange={() => false} onClose={() => {}} />
    },
    {
        name: 'Specific past dates',
        component: () => <RangeDatePicker isOutsideRange={isOutsideRange} />
    },
    {
        name: 'Block dates',
        component: () => <RangeDatePicker isOutsideRange={blockFridays} />
    }
];

export {examples};

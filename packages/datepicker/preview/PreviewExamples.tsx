import React, {Component} from 'react';
import {Datepicker} from '../src/Datepicker';

const DatepickerApp = () => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <Datepicker
            date={{year: '2018', month: '12', day: '5'}}
            label="Select Date"
            id="date"
            onDateChange={onDateChange}
        />
    );
};

const MyWorkingComponent = () => <DatepickerApp />;

const examples = [
    {
        name: 'Single Calendar',
        category: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};

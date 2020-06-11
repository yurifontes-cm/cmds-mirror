import React, {useState} from 'react';
import {Calendar} from '../src/Calendar';


// default
const DefaultCalendar = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })
    console.log('current date! ', currentDate);
    return (<Calendar onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
        
    }} id="yep" />);
}

const OneCalendarMonth = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })
    console.log('current date! ', currentDate);
    return (<Calendar numberOfMonths="one" onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
}

const TwoMonthCalendar = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 1,
        month: 1,
        year: 2020,
    })
    console.log('current date! ', currentDate);
    return (<Calendar numberOfMonths="two" onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} month={currentDate.month} year={currentDate.year} id="yep" />);
}

// TODO: 1. demo inside of a fixed width container

// TODO: 2. demo inside of an absolute container

const examples = [
    {
        name: 'Minimal inputs',
        category: 'Defaults',
        component: DefaultCalendar,
    },
    {
        name: 'One visible month',
        category: 'Number of months',
        component: OneCalendarMonth,
    },
    {
        name: 'Two visible months',
        category: 'Number of months',
        component: TwoMonthCalendar,
    },
];

export {examples};

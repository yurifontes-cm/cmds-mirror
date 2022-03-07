import React, {useState, useRef} from 'react';
import {Calendar} from '../src/Calendar';
import {InlineDialog} from '@cmds/inline-dialog';

// default

const KeyboardDisabledCheck = () => {
    const [currentDate, setCurrentDate] = useState({
        day: undefined,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);
    return (<Calendar
        date={{day: currentDate.day, month: currentDate.month, year: currentDate.year}}
        disabledDatesBefore={{day: 2, month: 3, year: 2020}}
        onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});

    }} id="yep" />);

}

const CalendarInBoxExample = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);
    return (
    <div style={{width: '338px', margin: '0 auto'}}>
        <div style={{border: '1px solid red'}}>
        <Calendar
            onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});

    }} id="yep" /></div>
    </div>);
}


const CalendarInAbsoluteExample = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    const [isActive, setActive] = useState(false);

    console.log('current date! ', currentDate);
    return (
    <div style={{width: '100px', margin: '0 auto', position: 'relative'}}>
        <button
            onClick={() => {
            setActive(!isActive);
        }}>
            Activate
        </button>
        {isActive
        ? <div style={{border: '1px solid red', position: 'absolute', top: '24px', left: '0px'}}>


        <Calendar
            numberOfMonths="two" date={{day: currentDate.day, month: currentDate.month, year: currentDate.year}} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});

    }} id="yep" /></div> : null}
    <div style={{width: '100px', height: '100px', background: 'purple'}}>

    </div>
    </div>);
}

const refTest = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    const calendarRef = useRef(null);

    console.log('current date! ', currentDate);
    return (<div><button
        onClick={() => {
        console.log('dimensions: ', calendarRef.current.getBoundingClientRect());
    }}>Get dimensions</button><Calendar
        ref={calendarRef} numberOfMonths="one" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" /></div>);
}

const ComplexDisablingMulti = () => {
    const [currentDate, setCurrentDate] = useState({
        day: undefined,
        month: 1,
        year: 2020,
    });

    const [startDate, setStartDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const [endDate, setEndDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const disableSingleDay = (dateObj: any) => {
        const {day, month, year} = dateObj;

        if (day <= 5) {
            return true;
        }

        return false;
    }

    // used disabledDatesBy to disable dates after a date
    // use disabledDatesBy to disable dates before a date
    // use disabledDatesBy to disable a specific day

    console.log('current date! ', currentDate);
    return (<Calendar
        disabledDatesBy={disableSingleDay}
        onSelectStartDate={(dateObj) => {
        setStartDate(dateObj);
    }} onSelectEndDate={(dateObj) => {
        setEndDate(dateObj);
    }} type="multi-date" startDate={startDate} endDate={endDate} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        // console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
}


const ComplexDisablingSingle = () => {
    const [currentDate, setCurrentDate] = useState({
        day: undefined,
        month: 1,
        year: 2020,
    });

    const [startDate, setStartDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const [endDate, setEndDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const disableSingleDay = (dateObj: any) => {
        const {day, month, year} = dateObj;

        if (day >= 11 && day <= 20) {
            return true;
        }

        return false;
    }

    // used disabledDatesBy to disable dates after a date
    // use disabledDatesBy to disable dates before a date
    // use disabledDatesBy to disable a specific day

    console.log('current date! ', currentDate);
    return (<Calendar
        disabledDatesBy={disableSingleDay}
        onSelectStartDate={(dateObj) => {
        setStartDate(dateObj);
    }} onSelectEndDate={(dateObj) => {
        setEndDate(dateObj);
    }} type="single-date" startDate={startDate} endDate={endDate} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        // console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
}

export const staticExamples = [
    {
        category: 'Disabled dates',
        name: 'Complex disabling multi',
        component: ComplexDisablingMulti,
    },
    {
        category: 'Disabled dates',
        name: 'Complex disabling single',
        component: ComplexDisablingSingle,
    },
    {
        category: 'Disabled dates',
        name: 'Test case',
        component: KeyboardDisabledCheck,
    },
    {
        name: 'In box',
        category: 'In stuff',
        component: CalendarInBoxExample,
    },
    {
        name: 'In Absolute',
        category: 'In stuff',
        component: CalendarInAbsoluteExample,
    },
    {
        name: 'Dimensions test',
        category: 'refs',
        component: refTest,
    },
];

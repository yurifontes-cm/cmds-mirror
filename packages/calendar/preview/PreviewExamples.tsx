import React, {useState, useRef} from 'react';
import {Calendar} from '../src/Calendar';


// default
const DefaultCalendar = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);
    return (<Calendar
        onSelectDate={({day, month, year}) => {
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
    return (<Calendar
        numberOfMonths="one" date={currentDate} onSelectDate={({day, month, year}) => {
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
    return (<Calendar
        numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
}

const CalendarDisabledDatesAfter = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 1,
        month: 1,
        year: 2020,
    })

    console.log('current date! ', currentDate);
    return (<Calendar
        disabledDatesAfter={{day: 2, month: 1, year: 2020}} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} month={currentDate.month} year={currentDate.year} id="yep" />);
}

const CalendarDisabledDatesBefore = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 31,
        month: 1,
        year: 2020,
    })

    console.log('current date! ', currentDate);
    return (<Calendar
        disabledDatesBefore={{day: 10, month: 1, year: 2020}} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} month={currentDate.month} year={currentDate.year} id="yep" />);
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

const MultiDate = () => {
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


    console.log('current date! ', currentDate);
    return (<Calendar
        onSelectStartDate={(dateObj) => {
        setStartDate(dateObj);
    }} onSelectEndDate={(dateObj) => {
        setEndDate(dateObj);
    }} type="multi-date" startDate={startDate} endDate={endDate} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        // console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
}


const MultiDatePreselected = () => {
    const [currentDate, setCurrentDate] = useState({
        day: undefined,
        month: 2,
        year: 2020,
    });

    const [startDate, setStartDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });

    const [endDate, setEndDate] = useState({
        day: 8,
        month: 2,
        year: 2020,
    });


    console.log('current date! ', currentDate);
    return (<Calendar
        onSelectStartDate={(dateObj) => {
        setStartDate(dateObj);
    }} onSelectEndDate={(dateObj) => {
        setEndDate(dateObj);
    }} type="multi-date" startDate={startDate} endDate={endDate} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        // console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
}



const MultiDateWithDisabled = () => {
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


    console.log('current date! ', currentDate);
    return (<Calendar
        onSelectStartDate={(dateObj) => {
        setStartDate(dateObj);
    }} onSelectEndDate={(dateObj) => {
        setEndDate(dateObj);
    }} type="multi-date" disabledDatesBefore={{
        day: 2,
        month: 5,
        year: 2020,
    }} disabledDatesAfter={{day: 5, month: 5, year: 2020}} startDate={startDate} endDate={endDate} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        // console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />);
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

const SiblingMonths = () => {
    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);
    return (<Calendar
        isSiblingMonthsVisible={true}
        date={currentDate}
        onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});

    }} id="yep" />);
}


const examples = [
    {
        name: 'Minimal inputs',
        category: 'Defaults',
        component: DefaultCalendar,
    },
    {
        name: 'Standard',
        category: 'Multi',
        component: MultiDate,
    },
    {
        name: 'Pre-selected',
        category: 'Multi',
        component: MultiDatePreselected,
    },
    {
        name: 'Disabled',
        category: 'Multi',
        component: MultiDateWithDisabled,
    },
    {
        category: 'Disabled dates',
        name: 'Disabled after',
        component: CalendarDisabledDatesAfter,
    },
    {
        category: 'Disabled dates',
        name: 'Disabled before',
        component: CalendarDisabledDatesBefore,
    },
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
        name: 'Show sibling months',
        category: 'Sibling months',
        component: SiblingMonths,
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

export {examples};

import React, {useState, useRef} from 'react';
import {Calendar} from '../src/Calendar';
import {InlineDialog} from '@cmds/inline-dialog';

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

const InlineDialogExample = () => {

    const [isCalendarPopupOpen, setCalendarPopupOpen] = useState(false);

    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    console.log('current date! ', currentDate);

    return (
        <InlineDialog
            onClose={() => {
                setCalendarPopupOpen(false);
            }}
            onTriggerClick={(openState) => {
                setCalendarPopupOpen(openState);
            }}
            triggerButtonSlot={
                <button
                    style={{
                        backgroundColor: 'rgba(66,140,244,.25)',
                        borderRadius: '.1875rem',
                        color: '#434d5d',
                        padding: 'calc(.5rem - 1px)',
                    }}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        style={{
                            display: 'block',
                            width: '20px',
                            height: '20px',
                        }}
                        viewBox="0 0 24 24">
                        <defs />
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </button>
            }
            offset={{
                top: '38px',
            }}
            contentSlot={
                <div>
                <Calendar
                    numberOfMonths="one" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />
                </div>
            }
            isDialogControlledOpen={isCalendarPopupOpen}
            id="dialog-calendar"
        />
    )
}


const InlineDialogDisabledDatesExample = () => {

    const [isCalendarPopupOpen, setCalendarPopupOpen] = useState(false);

    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    // console.log('current date! ', currentDate);

    return (
        <InlineDialog
            onClose={() => {
                setCalendarPopupOpen(false);
            }}
            onTriggerClick={(openState) => {
                setCalendarPopupOpen(openState);
            }}
            triggerButtonSlot={
                <button
                    style={{
                        backgroundColor: 'rgba(66,140,244,.25)',
                        borderRadius: '.1875rem',
                        color: '#434d5d',
                        padding: 'calc(.5rem - 1px)',
                    }}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        style={{
                            display: 'block',
                            width: '20px',
                            height: '20px',
                        }}
                        viewBox="0 0 24 24">
                        <defs />
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </button>
            }
            offset={{
                top: '38px',
            }}
            contentSlot={
                <div>
                <Calendar
                    disabledDatesBefore={{
                        day: 3,
                        month: 2,
                        year: 2020,
                    }}
                    numberOfMonths="one" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />
                </div>
            }
            isDialogControlledOpen={isCalendarPopupOpen}
            id="dialog-calendar"
        />
    )
}


const InlineDialogDisabledDatesTwoMonthExample = () => {

    const [isCalendarPopupOpen, setCalendarPopupOpen] = useState(false);

    const [currentDate, setCurrentDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    })

    // console.log('current date! ', currentDate);

    return (
        <InlineDialog
            onClose={() => {
                setCalendarPopupOpen(false);
            }}
            onTriggerClick={(openState) => {
                setCalendarPopupOpen(openState);
            }}
            triggerButtonSlot={
                <button
                    style={{
                        backgroundColor: 'rgba(66,140,244,.25)',
                        borderRadius: '.1875rem',
                        color: '#434d5d',
                        padding: 'calc(.5rem - 1px)',
                    }}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        style={{
                            display: 'block',
                            width: '20px',
                            height: '20px',
                        }}
                        viewBox="0 0 24 24">
                        <defs />
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </button>
            }
            offset={{
                top: '38px',
            }}
            contentSlot={
                <div>
                <Calendar
                    disabledDatesBefore={{
                        day: 3,
                        month: 2,
                        year: 2020,
                    }}
                    numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />
                </div>
            }
            isDialogControlledOpen={isCalendarPopupOpen}
            id="dialog-calendar"
        />
    )
}


const InlineDialogDisabledDatesRangeTwoMonthExample = () => {

    const [isCalendarPopupOpen, setCalendarPopupOpen] = useState(false);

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


    // console.log('current date! ', currentDate);

    return (
        <InlineDialog
            onClose={() => {
                setCalendarPopupOpen(false);
            }}
            onTriggerClick={(openState) => {
                setCalendarPopupOpen(openState);
            }}
            triggerButtonSlot={
                <button
                    style={{
                        backgroundColor: 'rgba(66,140,244,.25)',
                        borderRadius: '.1875rem',
                        color: '#434d5d',
                        padding: 'calc(.5rem - 1px)',
                    }}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        style={{
                            display: 'block',
                            width: '20px',
                            height: '20px',
                        }}
                        viewBox="0 0 24 24">
                        <defs />
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </button>
            }
            offset={{
                top: '38px',
            }}
            contentSlot={
                <div>
                <Calendar
                disabledDatesBefore={{
                        day: 3,
                        month: 2,
                        year: 2020,
                    }}
        onSelectStartDate={(dateObj) => {
        setStartDate(dateObj);
    }} onSelectEndDate={(dateObj) => {
        setEndDate(dateObj);
    }} type="multi-date" startDate={startDate} endDate={endDate} numberOfMonths="two" date={currentDate} onSelectDate={({day, month, year}) => {
        // console.log('setting current date to: ', {day, month, year});
        setCurrentDate({day, month, year});
    }} id="yep" />
                </div>
            }
            isDialogControlledOpen={isCalendarPopupOpen}
            id="dialog-calendar"
        />
    )
}

const controls = [
    {
        name: 'Selection type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Single calendar',
                id: 'single-date',
            },
            {
                name: 'Range calendar',
                id: 'multi-date',
            },
        ],
    },
    {
        name: 'Number of months',
        id: 'numberOfMonths',
        type: 'union',
        values: [
            {
                name: 'One',
                id: 'one',
            },
            {
                name: 'Two',
                id: 'two',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled dates before 3 Feb 2020',
                id: 'disabledBefore',
            },
            {
                name: 'Disabled dates after 3 Feb 2020',
                id: 'disabledAfter',
            },
            {
                name: 'Disable 5th - 10th every month',
                id: 'disabledCustom',
            },
            {
                name: 'Within popup',
                id: 'isWithinPopup',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        type: 'single-date',
        numberOfMonths: 'one',
        disabledCustom: false,
        isWithinPopup: false,
    },
}


const InteractiveExample = ({controlState}) => {


    const [isCalendarPopupOpen, setCalendarPopupOpen] = useState(true);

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

    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });

    const disabledDate = {
        day: 3,
        month: 2,
        year: 2020,
    };

    const calendarProps = {
        date: singleDate,
        onSelectStartDate: (dateObj) => {
            setStartDate(dateObj as any);
        },
        onSelectEndDate: (dateObj) => {
            setEndDate(dateObj as any);
        },
        disabledDatesBy: controlState.disabledCustom
            ? (dateObj) => {
                  const {day, month, year} = dateObj;

                  if (day > 5 && day < 10) {
                      return true;
                  }

                  return false;
              }
            : () => false,
        startDate,
        endDate,
        disabledDatesAfter: controlState.disabledAfter ? disabledDate : undefined,
        disabledDatesBefore: controlState.disabledBefore ? disabledDate : undefined,
        onSelectDate: setSingleDate,
        numberOfMonths: controlState.numberOfMonths,
        type: controlState.type,
        id: 'calendar-example',
    };


    return (<div>
        {controlState.isWithinPopup ? (
            <InlineDialog
                onClose={() => {
                    setCalendarPopupOpen(false);
                }}
                onTriggerClick={(openState) => {
                    setCalendarPopupOpen(true);
                }}
                buttonSlot={
                    <button
                        style={{
                            backgroundColor: 'rgba(66,140,244,.25)',
                            borderRadius: '.1875rem',
                            color: '#434d5d',
                            padding: 'calc(.5rem - 1px)',
                        }}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            style={{
                                display: 'block',
                                width: '20px',
                                height: '20px',
                            }}
                            viewBox="0 0 24 24">
                            <defs />
                            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                    </button>
                }
                offset={{
                    top: '38px',
                    left: 'auto',
                    right: '0',
                }}
                contentSlot={
                    <div>
                        <Calendar {...calendarProps} />
                    </div>
                }
                isDialogControlledOpen={isCalendarPopupOpen}
                id="dialog-calendar"
            />
        ) : (
            <Calendar {...calendarProps} />
        )}
    </div>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => {
            
    const calendarCodeOutput = `
    <Calendar
        id="example"
        numberOfMonths="${controlState.numberOfMonths}"${
        controlState.type === 'single-date'
            ? `
        date={{
            day: 2,
            month: 2,
            year: 2020,
        }}
        type="single-date"
        onSelectDate={(dateObj) => { console.log(dateObj); }}`
            : ''
    }${
        controlState.type === 'multi-date'
            ? `
        startDate={startDate}
        endDate={endDate}
        type="multi-date"
        onSelectStartDate={(dateObj) => { console.log(dateObj); }}
        onSelectEndDate={(dateObj) => { console.log(dateObj); }}`
            : ''
    }${
        controlState.disabledAfter
            ? `
        disabledDatesAfter={{
            day: 3,
            month: 2,
            year: 2020,
        }}`
            : ''
    }${
        controlState.disabledBefore
            ? `
        disabledDatesBefore={{
            day: 3,
            month: 2,
            year: 2020,
        }}`
            : ''
    }${
        controlState.disabledCustom
            ? `
        disabledDatesBy={(dateObj) => {
            const {day, month, year} = dateObj;

            if (day > 5 && day < 10) {
                return true;
            }

            return false;
        }}`
            : ''
    }
/>`;

return calendarCodeOutput;
        }
    },
    {
        name: 'Minimal inputs',
        category: 'Defaults',
        component: DefaultCalendar,
    },
    {
        name: 'Inside inlineDialog',
        category: 'Inline dialog',
        component: InlineDialogExample,
    },
    {
        name: 'Disabled dates',
        category: 'Inline dialog',
        component: InlineDialogDisabledDatesExample,
    },
    {
        name: 'Two months shown',
        category: 'Inline dialog',
        component: InlineDialogDisabledDatesTwoMonthExample,
    },
    {
        name: 'Multi',
        category: 'Inline dialog',
        component: InlineDialogDisabledDatesRangeTwoMonthExample,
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

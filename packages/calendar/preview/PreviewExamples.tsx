import React, {useState, useRef} from 'react';
import {Calendar} from '../src/Calendar';
import {InlineDialog} from '@cmds/inline-dialog';
import {staticExamples} from './StaticExamples';
import {CalendarPicker} from '../src/CalendarPicker';
import classNames from 'classnames';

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
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Default (none)',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'theme-dark',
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
                name: 'Show sibling months',
                id: 'isSiblingMonthsVisible',
            },
            {
                name: 'Within popup',
                id: 'isWithinPopup',
            },
            {
                name: 'Show previous month arrow',
                id: 'showPreviousArrow',
            },
            {
                name: 'Show next month arrow',
                id: 'showNextArrow',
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
        isSiblingMonthsVisible: false,
        isWithinPopup: false,
        showNextArrow: true,
        showPreviousArrow: true,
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
        isSiblingMonthsVisible: controlState.isSiblingMonthsVisible,
        isMonthNavigationPreviousVisible: controlState.showPreviousArrow,
        isMonthNavigationNextVisible: controlState.showNextArrow,
    };


    return (<div
        className={classNames({
        'preview-theme--dark': controlState.theme === 'theme-dark',
    })}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridGap: '16px'}}>
        <button
            type="button"
            onClick={() => {
            setSingleDate({day: 3, month: 2, year: 2022});
        }}>Set a date to Feb 3 2022</button>
            <button
                type="button"
                onClick={() => {
            setSingleDate({day: undefined, month: undefined, year: undefined});
        }}>Clear single date</button>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridGap: '16px'}}>
        <button
            type="button" onClick={() => {
            setStartDate({day: 8, month: 2, year: 2022});
        }}>Set range start to Feb 8 2022</button>
        <button
            type="button" onClick={() => {
            setEndDate({day: 15, month: 2, year: 2022});
        }}>Set range end to Feb 15 2022</button>
        <button
            type="button" onClick={() => {
            setStartDate({day: undefined, month: undefined, year: undefined});
            setEndDate({day: undefined, month: undefined, year: undefined});
        }}>Clear range</button>
        </div>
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



const calendarPickerControls = [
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
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Default (none)',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'theme-dark',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Label',
                id: 'hasLabel',
            },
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
                name: 'Show error',
                id: 'hasError',
            },
            {
                name: 'Viewport vertical',
                id: 'viewport-vertical',
            },
            {
                name: 'Viewport horizontal',
                id: 'viewport-horizontal',
            },
            {
                name: 'Competing calendar test',
                id: 'hasCompetingCalendar',
            },

            {
                name: 'isClearable',
                id: 'isClearable',
            },
            {
                name: 'Show previous month arrow',
                id: 'showPreviousArrow',
            },
            {
                name: 'Show next month arrow',
                id: 'showNextArrow',
            },
        ],
    },
];

const calendarPickerControlSetup = {
    controls: calendarPickerControls,
    defaultState: {
        type: 'single-date',
        numberOfMonths: 'one',
        disabledCustom: false,
        isSiblingMonthsVisible: false,
        hasError: false,
        isWithinPopup: false,
        hasLabel: true,
        viewport: false,
        hasCompetingCalendar: false,
        isClearable: false,
        showNextArrow: true,
        showPreviousArrow: true,
    },
}

const CalendarPickerExample = ({controlState}) => {

    const {numberOfMonths} = controlState;

    const [theDate, setTheDate] = useState('2022-02-02');

    const [theSecondDate, setTheSecondDate] = useState('2023-03-03');

    const [commitList, setCommitList] = useState([]);

    const addToCommitList = (newDate: string) => {
        setCommitList(commitList.concat([newDate]))
    }

    const [isDateValid, setIsDateValid] = useState();

    const disabledDate = {
        day: 3,
        month: 2,
        year: 2020,
    };

    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2020,
    });

    return (
        <div
            className={classNames({
            'preview-theme--dark': controlState.theme === 'theme-dark',
            [`viewport-vertical`]: controlState[`viewport-vertical`],
            [`viewport-horizontal`]: controlState[`viewport-horizontal`],
        })}>
            {controlState.hasCompetingCalendar ? <div><h2>Competing calendar</h2>
            <Calendar
                id="bob"
                onSelectEndDate={(() => {})}
                onSelectStartDate={() => {}}
                date={singleDate}
                onSelectDate={(dateObj) => {
                    setSingleDate(dateObj);
                }}
            /></div> : null}
            <CalendarPicker
                isMonthNavigationPreviousVisible={controlState.showPreviousArrow}
                isMonthNavigationNextVisible={controlState.showNextArrow}
                isClearable={controlState.isClearable}
                hideLabel={!controlState.hasLabel}
                disabledDatesBy={controlState.disabledCustom ? (dateObj) => {
                    const {day, month, year} = dateObj;

                          if (day > 5 && day < 10) {
                              return true;
                          }

                          return false;
                } : undefined}
                onCommit={
                    (newDate, validationMessage) => {
                        if (validationMessage.isValid) {
                            addToCommitList(newDate);
                        } else {
                            addToCommitList(`Error: ${validationMessage.message}`);
                        }

                    }}
                isInvalid={controlState.hasError}
                errorMessage={'Please use the format YYYY-MM-DD'}
                disabledDatesAfter={controlState.disabledAfter ? disabledDate : undefined}
                disabledDatesBefore={controlState.disabledBefore ? disabledDate : undefined}
                numberOfMonths={numberOfMonths}
                label="I'm a calendar picker"
                id="yep"
                date={theDate}
                onChange={(newDate) => {
                    setTheDate(newDate)
                }
            } />
             <CalendarPicker
                 isMonthNavigationPreviousVisible={controlState.showPreviousArrow}
                 isMonthNavigationNextVisible={controlState.showNextArrow}
                 hideLabel={!controlState.hasLabel}
                 disabledDatesBy={controlState.disabledCustom ? (dateObj) => {
                    const {day, month, year} = dateObj;

                          if (day > 5 && day < 10) {
                              return true;
                          }

                          return false;
                } : undefined}
                 onCommit={
                    (newDate, validationMessage) => {
                        if (validationMessage.isValid) {
                            addToCommitList(newDate);
                        } else {
                            addToCommitList(`Error: ${validationMessage.message}`);
                        }

                    }}
                 isInvalid={controlState.hasError}
                 errorMessage={'Please use the format YYYY-MM-DD'}
                 disabledDatesAfter={controlState.disabledAfter ? disabledDate : undefined}
                 disabledDatesBefore={controlState.disabledBefore ? disabledDate : undefined}
                 numberOfMonths={numberOfMonths}
                 label="I'm a calendar picker"
                 id="second"
                 date={theSecondDate}
                 onChange={(newDate) => {
                    setTheSecondDate(newDate)
                }
            } />
            <div>
                <h2>Commit log:</h2>

                {commitList.length > 0 ? <ul>
                    {commitList.map((item, index) => {
                        return <li key={index} style={{padding: '8px', borderTop: '1px solid #ddd', borderLeft: '1px solid #ddd', borderBottom: '1px solid #ddd'}}>{item !== '' ? item : 'empty'}</li>
                    })}
                </ul> : <div>empty</div>}

        </div>
        </div>
    )
}

const examples = [
    {
        name: 'CalendarPicker',
        category: 'Interactive',
        component: CalendarPickerExample,
        controlSetup: calendarPickerControlSetup,
    },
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
        },
    },
   ...staticExamples,
];

export {examples};

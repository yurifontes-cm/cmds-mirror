import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Calendar, CalendarPicker} from '@cmds/calendar';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {InlineDialog} from '@cmds/inline-dialog';
/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Examples',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Base calendar',
                id: 'base-calendar',
            },
            {
                name: 'Calendarpicker',
                id: 'calendarpicker',
            },
        ],
    },
    {
        name: 'Selection type',
        id: 'type',
        viewCategories: ['base-calendar'],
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
        viewCategories: ['base-calendar'],
        type: 'options',
        values: [
            {
                name: 'Disabled dates before 3 Feb 2023',
                id: 'disabledBefore',
            },
            {
                name: 'Disabled dates after 3 Feb 2023',
                id: 'disabledAfter',
            },
            {
                name: 'Disable 5th - 10th every month',
                id: 'disabledCustom',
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
    {
        name: 'Options',
        id: 'options',
        viewCategories: ['calendarpicker'],
        type: 'options',
        values: [
            {
                name: 'Show errors',
                id: 'hasErrors',
            },
            {
                name: 'Disabled dates before 3 Feb 2023',
                id: 'disabledBefore',
            },
            {
                name: 'Disabled dates after 3 Feb 2023',
                id: 'disabledAfter',
            },
            {
                name: 'Disable 5th - 10th every month',
                id: 'disabledCustom',
            },
            {
                name: 'Clearable',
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const CalendarExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        type: 'single-date',
        numberOfMonths: 'one',
        disabledCustom: false,
        isWithinPopup: false,
        viewCategory: 'base-calendar',
        hasErrors: false,
        isClearable: false,
        showPreviousArrow: true,
        showNextArrow: true,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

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
        year: 2023,
    });

    const disabledDate = {
        day: 3,
        month: 2,
        year: 2023,
    };

    const [singleCalendarDate, setSingleCalendarDate] = useState('2023-05-05');

    const [isValid, setIsValid] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    const getPickerValidation = (newDate, details) => {
        const {response, isValid: isValidDate} = details;

        console.log(details);

        const errorMessages = {
            invalid: 'The date you picked is not valid',
            disabled: 'The date you picked is disabled',
        }

        setIsValid(isValidDate);
        if (isValidDate) {
            return;
        }

        const errorMsg = errorMessages[response];

        setErrorMessage(errorMsg);
    }


    const calendarPickerProps = {
        date: singleCalendarDate,
        isInvalid: !isValid,
        errorMessage,
        isMonthNavigationPreviousVisible: exampleState.showPreviousArrow,
        isMonthNavigationNextVisible: exampleState.showNextArrow,
        isClearable: exampleState.isClearable,
        disabledDatesAfter: exampleState.disabledAfter ? disabledDate : undefined,
        disabledDatesBefore: exampleState.disabledBefore ? disabledDate : undefined,
        numberOfMonths: exampleState.numberOfMonths,
        id: 'calendarpicker-example',
        label: 'Select a date',
        onCommit: (newDate, details) => {
            getPickerValidation(newDate, details);
        },
        onChange: (newDate, details) => {
            setSingleCalendarDate(newDate);
            getPickerValidation(newDate, details);
        },
        disabledDatesBy: exampleState.disabledCustom
            ? (dateObj) => {
                  const {day, month, year} = dateObj;

                  if (day > 5 && day < 10) {
                      return true;
                  }

                  return false;
              }
            : () => false,
    }

    const calendarProps = {
        date: singleDate,
        onSelectStartDate: (dateObj) => {
            setStartDate(dateObj as any);
        },
        onSelectEndDate: (dateObj) => {
            setEndDate(dateObj as any);
        },
        disabledDatesBy: exampleState.disabledCustom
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
        isMonthNavigationPreviousVisible: exampleState.showPreviousArrow,
        isMonthNavigationNextVisible: exampleState.showNextArrow,
        disabledDatesAfter: exampleState.disabledAfter ? disabledDate : undefined,
        disabledDatesBefore: exampleState.disabledBefore ? disabledDate : undefined,
        onSelectDate: setSingleDate,
        numberOfMonths: exampleState.numberOfMonths,
        type: exampleState.type,
        id: 'calendar-example',
    };

    const calendarCodeOutput = `
        <CalendarPicker
            id="example"${!exampleState.showPreviousArrow ? `
            isMonthNavigationPreviousVisible={false}` : ``}${!exampleState.showNextArrow ? `
            isMonthNavigationNextVisible={false}` : ``}
            numberOfMonths="${exampleState.numberOfMonths}"${
        exampleState.type === 'single-date'
            ? `
            date={{
                day: 2,
                month: 2,
                year: 2023,
            }}
            type="single-date"
            onSelectDate={({day, month, year}) => {
                setSingleDate({day, month, year});
            }}`
            : ''
    }${
        exampleState.type === 'multi-date'
            ? `
            startDate={startDate}
            endDate={endDate}
            type="multi-date"
            onSelectStartDate={({day, month, year}) => { 
                setStartDate({day, month, year});
            }}
            onSelectEndDate={({day, month, year}) => { 
                setEndDate({day, month, year});
            }}`
            : ''
    }${
        exampleState.disabledAfter
            ? `
            disabledDatesAfter={{
                day: 3,
                month: 2,
                year: 2023,
            }}`
            : ''
    }${
        exampleState.disabledBefore
            ? `
            disabledDatesBefore={{
                day: 3,
                month: 2,
                year: 2023,
            }}`
            : ''
    }${
        exampleState.disabledCustom
            ? `
            disabledDatesBy={({day, month, year}) => {
                const {day, month, year} = dateObj;

                if (day > 5 && day < 10) {
                    return true;
                }

                return false;
            }}`
            : ''
    }
        />`;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        minWidth={370}
                        componentSlot={
                            <div>
                                {exampleState.viewCategory === 'base-calendar'
                                ? <React.Fragment>
                                {exampleState.isWithinPopup ? (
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
                                </React.Fragment> : <CalendarPicker {...calendarPickerProps} />}
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="Calendar"
                exampleState={exampleState}
                controls={controls}
                hiddenProps={['disabledCustom']}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';${exampleState.viewCategory === 'base-calendar' ? `
import {Calendar} from '@cmds/calendar';
import {InlineDialog} from '@cmds/inline-dialog';
import {CalendarIcon} from '@cmds/icon';
 
const Example = () => {
    ${exampleState.type === 'single-date' ? `
    const [singleDate, setSingleDate] = useState({
        day: 2,
        month: 2,
        year: 2023,
    });` : ``}
    ${exampleState.type === 'multi-date' ? `const [startDate, setStartDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });

    const [endDate, setEndDate] = useState({
        day: undefined,
        month: undefined,
        year: undefined,
    });
    ` : ``}
    return (
    ${
        exampleState.isWithinPopup
            ? `
        <InlineDialog
            onClose={() => {}}
            onTriggerClick={(openState) => {}}
            triggerButtonSlot={
                <button>
                    <CalendarIcon />
                </button>
            }
            offset={popupOffset}
            contentSlot={${`${calendarCodeOutput}`}}
            isDialogControlledOpen={true}
            id="dialog-calendar"
        />`
            : `${calendarCodeOutput}`
    }
    );
}

export {Example};` : `
import {CalendarPicker} from '@cmds/calendar;

const Example = () => {

    const [singleCalendarDate, setSingleCalendarDate] = useState('2023-05-05');${exampleState.hasErrors ? `
    
    const [isValid, setIsValid] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    const getPickerValidation = (newDate, details) => {
        const {message, isValid: isValidDate} = details;

        const errorMessages = {
            invalid: 'The date you picked is not valid',
            disabled: 'The date you picked is disabled',
        }

        setIsValid(isValidDate);
        if (isValidDate) {
            fetch('something');
            return;
        }

        setErrorMessage(errorMessages[message]);
    }` : ``}

    return (
        <CalendarPicker
            date={singleCalendarDate}${exampleState.isClearable ? `
            isClearable={true}` : ``}${!exampleState.showPreviousArrow ? `
            isMonthNavigationPreviousVisible={false}` : ``}${!exampleState.showNextArrow ? `
            isMonthNavigationNextVisible={false}` : ``}
            onChange={(newDate) => {
                setSingleCalendarDate(newDate);
            }}
            onCommit={(newDate, {isValid, message}) => {
                // for specific triggers to fetch calls etc${exampleState.hasErrors ? `
                getPickerValidation(newDate, details);`: ``}
            }}${exampleState.hasErrors ? `
            isInvalid={!isValid}
            errorMessage={errorMessage}` : ``}
            id="calendarpicker-example"
            numberOfMonths="${exampleState.numberOfMonths}"${
        exampleState.disabledAfter
            ? `
            disabledDatesAfter={{
                day: 3,
                month: 2,
                year: 2023,
            }}`
            : ''
    }${
        exampleState.disabledBefore
            ? `
            disabledDatesBefore={{
                day: 3,
                month: 2,
                year: 2023,
            }}`
            : ''
    }${
        exampleState.disabledCustom
            ? `
            disabledDatesBy={({day, month, year}) => {
                const {day, month, year} = dateObj;

                if (day > 5 && day < 10) {
                    return true;
                }

                return false;
            }}`
        : ''
}
        />
    );
}
`}`}
            />
        </div>
    );
};

export {CalendarExamples};

import React, {useState, useEffect, useRef, Fragment} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {createCalendarBase, generateCalendarTableArray, getLastDayIndex} from './utils/calendarUtils';
import {dateObjectToState} from './utils/dateObjectToState';
import {monthMinMax} from './utils/monthMinMax';
import {CalendarTable} from './CalendarTable';
import {CalendarHeader} from './CalendarHeader';
import {DateInput} from './DateInput';
import {CalendarNav} from './CalendarNav';

interface DatepickerProps {
    date?: DateTypes;
    isDateBlank?: boolean;
    label: string;
    id: string;
    validateErrorMessage: string;
    onDateChange: () => void;
}

type DateTypes = {
    year: number;
    month: number;
    day: number;
};

const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];

const displayMonth = (month: number) => {
    return months[month - 1].substr(0, 3);
};

export const displayDate = (date: number) => {
    // IE 11 polyfill for padStart
    if (!String.prototype.padStart) {
        String.prototype.padStart = function padStart(targetLength, padString) {
            targetLength = targetLength >> 0; //truncate if number or convert non-number to 0;
            padString = String(typeof padString !== 'undefined' ? padString : ' ');
            if (this.length > targetLength) {
                return String(this);
            } else {
                targetLength = targetLength - this.length;
                if (targetLength > padString.length) {
                    padString += padString.repeat(targetLength / padString.length); //append to original to ensure we are longer than needed
                }
                return padString.slice(0, targetLength) + String(this);
            }
        };
    }

    // when date is undefined
    if (date == null) return;

    return date.toString().padStart(2, '0');
};

const getCalDetails = (
    calendar: [],
    selectedMonth: number,
    selectedYear: number,
    direction: 'prev' | 'next' | 'current'
): number[] => {
    const cTable = generateCalendarTableArray(calendar);

    let cSelectedMonth = 0;
    switch (direction) {
        case 'prev':
            cSelectedMonth = monthMinMax(selectedMonth - 1);
            break;
        case 'next':
            cSelectedMonth = monthMinMax(selectedMonth + 1);
            break;
        case 'current':
            cSelectedMonth = selectedMonth;
            break;
        default:
            break;
    }

    const cSelectedDisplayMonth = months[cSelectedMonth] || months[months.length - 1];

    let cSelectedYear = 0;
    if (direction === 'prev') {
        cSelectedYear = cSelectedMonth === 11 ? selectedYear - 1 : selectedYear;
    } else {
        cSelectedYear = cSelectedMonth === 0 ? selectedYear + 1 : selectedYear;
    }

    // get the last day of the prev month
    const [cLastLine] = cTable.slice(-1);
    const cSelectedMonthLastDate = getLastDayIndex(cLastLine);

    return [cTable, cSelectedMonth, cSelectedDisplayMonth, cSelectedYear, cSelectedMonthLastDate];
};

/**
 * The currentDate, currentMonth, currentYear is the value choosen and displayed in the input field.
 * The selectedDate, selectedMonth, selectedYear is the value selected and updated with the keyboard keys.
 */
const Datepicker = ({date, isDateBlank, validateErrorMessage, label, id, onDateChange}: DatepickerProps) => {
    // declare const
    const calId = `${date.year}${date.month}${date.day}`;
    // console.log('iddddd:', id);
    // declare of refs
    const calendars = useRef<HTMLDivElement>(null);
    const currentCal = useRef<HTMLDivElement>(null);
    const prevCal = useRef<HTMLDivElement>(null);
    const nextCal = useRef<HTMLDivElement>(null);

    // init declaration of the calendar
    const initialCalendar = createCalendarBase({weekNumbers: true});

    // declare states
    // current cal value
    const [isActive, setIsActive] = useState(false);
    const [isError, setIsError] = useState(false);
    const [inputFlag, setInputFlag] = useState(false);
    const [curCal, setCurCal] = useState(date);
    const [focusFalg, setFocusFlat] = useState(true);
    const [showCal, setShowCal] = useState(false);
    const [curCalSize, setCurCalSize] = useState({});
    const [cal, setCal] = useState(dateObjectToState(initialCalendar, curCal));
    // const [dateValue, setDateValue] = useState(`${displayDate(date.day)} ${displayMonth(date.month)} ${date.year}`);
    // const [dateValue, setDateValue] = useState(
    //     isDateBlank ? '' : `${displayDate(date.year)}-${displayDate(date.month)}-${displayDate(date.day)}`
    // );
    const [dateValue, setDateValue] = useState(isDateBlank ? '' : `${date.year}-${date.month}-${date.day}`);

    const {calendar, selectedMonth, selectedYear, prevCalendar, nextCalendar} = cal;

    // current month
    const [selectedCalendarTable, , selectedDisplayMonth, , selectedMonthLastDate] = getCalDetails(
        calendar,
        selectedMonth,
        selectedYear,
        'current'
    );

    // prev month
    const [
        prevCalendarTable,
        prevSelectedMonth,
        prevSelectedDisplayMonth,
        prevSelectedYear,
        prevSelectedMonthLastDate,
    ] = getCalDetails(prevCalendar, selectedMonth, selectedYear, 'prev');

    // next month
    const [nextCalendarTable, nextSelectedMonth, nextSelectedDisplayMonth, nextSelectedYear] = getCalDetails(
        nextCalendar,
        selectedMonth,
        selectedYear,
        'next'
    );

    // close the calendar
    const closeCal = () => {
        // NOTE: we cannot control the html so doing this way for now
        document.querySelector('html').setAttribute('style', 'overflow: initial');

        // NOTE: we cannot control the `<Input>` ref so doing this way for now
        if (!isActive) return;

        document.querySelector(`#${id}`).focus();
        setShowCal(false);
        setIsActive(false);
    };

    // Triggers when changing to a different month
    const onCalChange = (updatedDay: number, updatedMonth: number, updatedYear: number, direction: 'prev' | 'next') => {
        const changedMonth = direction === 'prev' ? prevSelectedMonth - 1 : nextSelectedMonth + 1;
        const calMonth = monthMinMax(changedMonth);
        let calYear = 0;
        if (direction === 'prev') {
            calYear = calMonth === 11 ? prevSelectedYear - 1 : prevSelectedYear;
        } else {
            calYear = calMonth === 0 ? nextSelectedYear + 1 : nextSelectedYear;
        }

        // update states
        setCal({
            ...cal,
            calendar: initialCalendar({
                year: updatedYear,
                month: updatedMonth,
            }),
            prevCalendar: initialCalendar({
                year: direction === 'prev' ? calYear : selectedYear,
                month: direction === 'prev' ? calMonth : selectedMonth,
            }),
            nextCalendar: initialCalendar({
                year: direction === 'prev' ? selectedYear : calYear,
                month: direction === 'prev' ? selectedMonth : calMonth,
            }),
            selectedDate: updatedDay,
            selectedMonth: updatedMonth,
            selectedYear: updatedYear,
        });

        return;
    };

    const handleInputFocus = () => {
        setShowCal(true);
        setIsActive(true);

        // NOTE: we cannot control the html so doing this way for now
        document.querySelector('html').setAttribute('style', 'overflow: hidden');
    };

    const _checkNaN = (val) => {
        return isNaN(parseInt(val)) ? 0 : parseInt(val);
    };

    const handleInputBlur = (inputVal) => {
        setTimeout(() => {
            const [year, month, day] = inputVal.split('-');

            // console.log('----');

            // if ((showCal || document.activeElement.id === id || isNaN(day)) && !isActive) return;
            // if (showCal || document.activeElement.id !== '' || isNaN(day) || !isActive) return;

            if (showCal || isActive) return;

            // onDateChange({
            //     id,
            //     day: displayDate(day).toString(),
            //     month: displayDate(month + 1).toString(),
            //     year: year.toString(),
            // });

            onDateChange({
                id,
                day: displayDate(_checkNaN(day)).toString(),
                month: displayDate(_checkNaN(month)).toString(),
                year: _checkNaN(year).toString(),
            });

            setIsActive(false);
        }, 100);
    };

    const updateCalHeight = (ele: HTMLTableElement) => {
        setCurCalSize({
            height: ele.clientHeight + 80,
        });
    };

    // when choosing the date and update the focus on the date in the calendar
    const onSelectDate = (
        {day, month, year}: {day: number; month: number; year: number},
        initCal: boolean,
        inputChange: boolean
    ) => () => {
        setCal({
            ...cal,
            ...(initCal && {
                calendar: initialCalendar({
                    year: year,
                    month,
                }),
            }),
            selectedDate: day,
            selectedMonth: month,
            selectedYear: year,
            currentDate: day,
            currentMonth: month + 1,
            currentYear: year,
        });

        // update curCal
        // setCurCal({day: day.toString(), month: month.toString(), year: year.toString()});
        // setCurCal({day, month: month + 1, year});
        setCurCal({day, month: month + 1, year});

        // setDateValue(`${displayDate(day)} ${displayMonth(month + 1)} ${year}`);
        // setDateValue(`${year}-${month + 1}-${displayDate(day)}`);
        // setDateValue(`${year}-${month + 1}-${day}`);
        if (inputChange) {
            setDateValue(`${year.toString()}-${(month + 1).toString()}-${day.toString()}`);
            // setDateValue(`${year.toString()}-${displayDate(month + 1).toString()}-${displayDate(day).toString()}`);

            // tell the input field not to update the target value, the target valu will be controlled by its own state (controlled)
            setInputFlag(false);
        } else {
            setDateValue(`${year.toString()}-${displayDate(month + 1).toString()}-${displayDate(day).toString()}`);

            // tell the input field to update the target value
            // console.log('send', year);
            setInputFlag(true);
        }
        // setDateValue(`${year}-${month}-${day}`);

        // onDateChange({id, day, month: month + 1, year});

        onDateChange({
            id,
            day: displayDate(day).toString(),
            month: displayDate(month + 1).toString(),
            year: year.toString(),
        });

        // if choosing the date from the cal, we are use the date is valid so remove the validation error
        if (inputChange == null) {
            setIsError(false);
        }

        // close the calendar
        if (!inputChange) closeCal();
    };

    // Change date in the input field
    const onChangeDate = (
        {day, month, year}: {day: number; month: number; year: number},
        inputChange: boolean
    ): void => {
        // setShowCal(true);
        // setIsActive(true);
        handleInputFocus();
        // update the focusFlag first
        setFocusFlat(true);

        const prevCalMonth = monthMinMax(month - 1);
        const prevCalYear = prevCalMonth === 11 ? year - 1 : year;

        onSelectDate({day, month, year}, true, inputChange)();
    };

    // set either .is-selected or .is-current in the button
    const isSetDate = ({day, month, year}: {day: number; month: number; year: number}, isCurrent: boolean) => {
        const {currentDate, currentMonth, currentYear, selectedDate, selectedMonth, selectedYear} = cal;
        // console.log(currentMonth);
        return isCurrent
            ? currentDate === day && currentMonth === month && currentYear === year
            : selectedDate === day && selectedMonth === month && selectedYear === year;
    };

    // when pressed keyboard key on each date
    const onButtonKeys = ({day, month, year}: {day: number; month: number; year: number}) => (
        event: React.KeyboardEvent<HTMLDivElement>
    ) => {
        // update the focusFlag first
        setFocusFlat(false);

        const {key} = event;

        const arrowControls: {[key: string]: number} = {
            ArrowUp: day - 7,
            ArrowDown: day + 7,
            ArrowLeft: day - 1,
            ArrowRight: day + 1,
        };

        // close the calendar with esc
        if (key === 'Escape') {
            closeCal();
            return;
        }

        if (!arrowControls.hasOwnProperty(key)) {
            return;
        }

        // for current month
        let updatedDay = arrowControls[key];
        let updatedMonth = month;
        let updatedYear = year;

        // for prev month
        if (updatedDay < 1) {
            updatedDay = prevSelectedMonthLastDate;
            updatedMonth = prevSelectedMonth;
            updatedYear = prevSelectedYear;

            onCalChange(updatedDay, updatedMonth, updatedYear, 'prev');
        } else if (updatedDay > selectedMonthLastDate) {
            updatedDay = 1;
            updatedMonth = nextSelectedMonth;
            updatedYear = nextSelectedYear;

            onCalChange(updatedDay, updatedMonth, updatedYear, 'next');
        } else {
            // update cal state
            setCal({
                ...cal,
                selectedDate: updatedDay,
                selectedMonth: updatedMonth,
                selectedYear: updatedYear,
            });
        }
    };

    const handlePrevious = () => {
        onCalChange(prevSelectedMonthLastDate, prevSelectedMonth, prevSelectedYear, 'prev');
    };

    const handleNext = () => {
        onCalChange(1, nextSelectedMonth, nextSelectedYear, 'next');
    };

    const handleClickOutside = () => {
        closeCal();
    };

    /**
     * Use miltiple useEffect for seperating its own logic
     * https://reactjs.org/docs/hooks-effect.html#tip-use-multiple-effects-to-separate-concerns
     */

    // requies this when press keys and updated the state, it will do the focus.
    useEffect(() => {
        if (focusFalg) return;

        const focusableElement = document.querySelector<HTMLButtonElement>('.is-selected.c-datepicker__day--btn');

        if (!focusableElement || !focusableElement.classList.contains('is-selected')) return;

        focusableElement.focus();
    });

    // set the initial height of the calendar
    // mark the current date in the calendar
    useEffect(() => {
        if (!currentCal.current) return;

        // update height
        updateCalHeight(currentCal.current.querySelector('.c-datepicker__calendar-table') as any);

        // mark the current date
        setCal({
            ...cal,
            currentDate: parseInt(curCal.day as any),
            currentMonth: parseInt(curCal.month as any) - 1,
            currentYear: parseInt(curCal.year as any),
        });
    }, [showCal]);

    // Update the calendar height when moved to prev/next calendar
    useEffect(() => {
        if (!currentCal.current) return;

        updateCalHeight(currentCal.current.querySelector<HTMLTableElement>('.c-datepicker__calendar-table') as any);
    }, [cal]);

    // update the flag to only detect the current datepicker on blur
    // useEffect(() => {
    //     setIsActive(true);
    // }, [isActive]);

    const formatDateValue = () => {
        // const [year, month, day] = dateValue.split('-');

        // // if the input field is blank
        // if (dateValue === '') return dateValue;

        // console.log('day', day.length);

        // if (month.length === 2 && day.length === 2) {
        //     // console.log('two');
        //     const newDateValue = `${year}-${displayDate(parseInt(month))}-${displayDate(parseInt(day))}`;

        //     return newDateValue;
        // } else {
        //     // console.log('one');
        //     return dateValue;
        // }
        // console.log('formatDateValue', dateValue);
        return dateValue;
    };

    return (
        <ReactClickOutside id={`datepicker-${calId}`} callback={handleClickOutside}>
            <div className="c-datepicker">
                <div className="c-datepicker__input-wrapper">
                    <DateInput
                        onChangeDate={onChangeDate}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        validateErrorMessage={validateErrorMessage}
                        id={id}
                        label={label}
                        dateValue={dateValue}
                        // dateValue={formatDateValue()}
                        closeCal={closeCal}
                        inputFlag={inputFlag}
                        isError={isError}
                        setIsError={setIsError}
                    />
                </div>
                {showCal && (
                    <Fragment>
                        <CalendarNav onPrevious={handlePrevious} onNext={handleNext} />
                        <div style={curCalSize} className="c-datepicker__calendars-view">
                            <div ref={calendars} className="c-datepicker__calendars">
                                <div ref={prevCal} className="c-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${prevSelectedDisplayMonth} ${prevSelectedYear}`} />
                                    <CalendarTable
                                        selectedMonth={prevSelectedMonth}
                                        selectedYear={prevSelectedYear}
                                        calendar={prevCalendarTable}
                                        focusable={false}
                                    />
                                </div>
                                <div ref={currentCal} className="c-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${selectedDisplayMonth} ${selectedYear}`} />
                                    <CalendarTable
                                        calendar={selectedCalendarTable}
                                        selectedMonth={selectedMonth}
                                        selectedYear={selectedYear}
                                        isSetDate={isSetDate}
                                        onSelectDate={onSelectDate}
                                        onButtonKeys={onButtonKeys}
                                    />
                                </div>
                                <div ref={nextCal} className="c-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${nextSelectedDisplayMonth} ${nextSelectedYear}`} />
                                    <CalendarTable
                                        selectedMonth={nextSelectedMonth}
                                        selectedYear={nextSelectedYear}
                                        calendar={nextCalendarTable}
                                        focusable={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </Fragment>
                )}
            </div>
        </ReactClickOutside>
    );
};

export {Datepicker};

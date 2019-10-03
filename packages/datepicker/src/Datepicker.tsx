import React, {Fragment, useState} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {createCalendarBase} from './calendarUtils';
import {dateObjectToState} from './dateObjectToState';
import {monthMinMax} from './monthMinMax';
import {CalendarNav} from './CalendarNav';
import {CalendarHeader} from './CalendarHeader';
import {CalendarTable} from './CalendarTable';
import './Datepicker.scss';

type DatepickerProps = {
    date: {};
    label: string;
    id: string;
    onDateChange: (dateObj: {}) => void;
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

const padString = (str) => (str.length < 2 ? `0${str}` : str);

const generateCalendarTableArray = (calendar) => {
    // console.log('calendar', calendar);
    const rowArray = Array.from({length: calendar.length / 7}).map((row, rowIndex) => {
        const start = rowIndex * 7;
        const end = start + 7;

        return calendar.slice(start, end);
    });

    return rowArray;
};

/**
 * Write your component purpose here.
 */
const Datepicker: React.SFC<DatepickerProps> = ({date, label, id}) => {
    const initialCalendar = createCalendarBase({weekNumbers: true});

    const [showCal, setShowCal] = useState(true);
    const [state, setState] = useState(dateObjectToState(initialCalendar, date));
    const [dateValue, setDateValue] = useState('');

    const handleFocus = () => {
        setShowCal(true);
    };

    const onPrevious = () => {
        const {selectedMonth, selectedYear} = state;
        const nextMonth = selectedMonth - 1;

        const newSelectedMonth = monthMinMax(nextMonth);

        const newSelectedYear = newSelectedMonth === 11 ? selectedYear - 1 : selectedYear;

        const prevCalendarMonth = monthMinMax(newSelectedMonth - 1);
        const nextCalendarMonth = monthMinMax(newSelectedMonth + 1);

        const prevCalendarYear = nextCalendarMonth === 1 ? newSelectedYear - 1 : newSelectedYear;
        const nextCalendarYear = nextCalendarMonth === 0 ? newSelectedYear + 1 : newSelectedYear;

        const cal = document.querySelector('.c-datepicker__calendars');

        cal.setAttribute('style', 'transition: transform 0.3s ease; transform: translateX(135px)');
        cal.addEventListener('transitionend', () => {
            cal.setAttribute('style', 'transition: none; transform: translateX(-178px)');
            setState({
                ...state,
                selectedMonth: newSelectedMonth,
                selectedYear: newSelectedYear,
                nextSelectedMonth: nextCalendarMonth,
                nextSelectedYear: nextCalendarYear,
                prevCalendar: initialCalendar({
                    year: prevCalendarYear,
                    month: prevCalendarMonth,
                }),
                nextCalendar: initialCalendar({
                    year: nextCalendarYear,
                    month: nextCalendarMonth,
                }),
                calendar: initialCalendar({
                    year: selectedYear,
                    month: nextMonth,
                }),
            });
        });

        // setState({
        //     ...state,
        //     selectedMonth: newSelectedMonth,
        //     selectedYear: newSelectedYear,
        //     nextSelectedMonth: nextCalendarMonth,
        //     nextSelectedYear: nextCalendarYear,
        //     prevCalendar: initialCalendar({
        //         year: prevCalendarYear,
        //         month: prevCalendarMonth,
        //     }),
        //     nextCalendar: initialCalendar({
        //         year: nextCalendarYear,
        //         month: nextCalendarMonth,
        //     }),
        //     calendar: initialCalendar({
        //         year: selectedYear,
        //         month: nextMonth,
        //     }),
        // });
    };

    const onNext = () => {
        const {selectedMonth, selectedYear} = state;

        const nextMonth = selectedMonth + 1;

        const newSelectedMonth = monthMinMax(nextMonth);

        const newSelectedYear = newSelectedMonth === 0 ? selectedYear + 1 : selectedYear;

        const prevCalendarMonth = monthMinMax(newSelectedMonth - 1);
        const nextCalendarMonth = monthMinMax(newSelectedMonth + 1);

        // console.log(nextCalendarMonth, newSelectedYear);

        const prevCalendarYear = nextCalendarMonth === 1 ? newSelectedYear - 1 : newSelectedYear;
        const nextCalendarYear = nextCalendarMonth === 0 ? newSelectedYear + 1 : newSelectedYear;

        console.log(prevCalendarYear);

        const cal = document.querySelector('.c-datepicker__calendars');

        cal.setAttribute('style', 'transition: transform 0.3s ease; transform: translateX(-494px)');
        cal.addEventListener('transitionend', () => {
            cal.setAttribute('style', 'transition: none; transform: translateX(-178px)');
            setState({
                ...state,
                selectedMonth: newSelectedMonth,
                selectedYear: newSelectedYear,
                nextSelectedMonth: nextCalendarMonth,
                nextSelectedYear: nextCalendarYear,
                prevCalendar: initialCalendar({
                    year: prevCalendarYear,
                    month: prevCalendarMonth,
                }),
                nextCalendar: initialCalendar({
                    year: nextCalendarYear,
                    month: nextCalendarMonth,
                }),
                calendar: initialCalendar({
                    year: selectedYear,
                    month: nextMonth,
                }),
            });
        });

        // setState({
        //     ...state,
        //     selectedMonth: newSelectedMonth,
        //     selectedYear: newSelectedYear,
        //     nextSelectedMonth: nextCalendarMonth,
        //     nextSelectedYear: nextCalendarYear,
        //     nextCalendar: initialCalendar({
        //         year: nextCalendarYear,
        //         month: nextCalendarMonth,
        //     }),
        //     calendar: initialCalendar({
        //         year: selectedYear,
        //         month: nextMonth,
        //     }),
        // });
    };

    const onSelectDate = (selectedDate) => (event) => {
        const {day, year, month} = selectedDate;

        setDateValue(`${year}-${padString(`${month + 1}`)}-${padString(`${day}`)}`);
    };

    const {calendar, selectedMonth, selectedYear, prevCalendar, nextCalendar} = state;

    const rowArray = generateCalendarTableArray(calendar);
    const selectedDisplayMonth = months[selectedMonth] || months[months.length - 1];

    const nextCalendarTable = generateCalendarTableArray(nextCalendar);
    const nextSelectedMonth = monthMinMax(selectedMonth + 1);
    const nextSelectedDisplayMonth = months[nextSelectedMonth] || months[months.length - 1];
    const nextSelectedYear = nextSelectedMonth === 0 ? selectedYear + 1 : selectedYear;

    const prevCalendarTable = generateCalendarTableArray(prevCalendar);
    const prevSelectedMonth = monthMinMax(selectedMonth - 1);
    const prevSelectedDisplayMonth = months[prevSelectedMonth] || months[months.length - 1];
    const prevSelectedYear = nextSelectedMonth === 1 ? selectedYear - 1 : selectedYear;

    return (
        <div className="c-datepicker">
            <div className="c-datepicker__input-wrapper">
                <input
                    aria-label={label}
                    aria-describedby="datepicker-sr-msg"
                    className="c-datepicker__input"
                    type="text"
                    id={id}
                    name={id}
                    placeholder={label}
                    autoComplete="off"
                    value={dateValue}
                    readOnly={true}
                    onFocus={handleFocus}
                />
                <p id="datepicker-sr-msg" className="cmds-g-visuallyhidden">
                    Press the down arrow key to select a date.
                </p>
            </div>
            {showCal && (
                <Fragment>
                    <CalendarNav onPrevious={onPrevious} onNext={onNext} />
                    <div className="c-datepicker__calendars-view">
                        <div className="c-datepicker__calendars">
                            <div className="c-datepicker__calendar">
                                <CalendarHeader currentMonthTitle={`${prevSelectedDisplayMonth} ${prevSelectedYear}`} />
                                <CalendarTable
                                    selectedMonth={prevSelectedMonth}
                                    selectedYear={prevSelectedYear}
                                    onSelectDate={onSelectDate}
                                    rowArray={prevCalendarTable}
                                />
                            </div>
                            <div className="c-datepicker__calendar">
                                <CalendarHeader currentMonthTitle={`${selectedDisplayMonth} ${selectedYear}`} />
                                <CalendarTable
                                    selectedMonth={selectedMonth}
                                    selectedYear={selectedYear}
                                    onSelectDate={onSelectDate}
                                    rowArray={rowArray}
                                />
                            </div>
                            <div className="c-datepicker__calendar">
                                <CalendarHeader currentMonthTitle={`${nextSelectedDisplayMonth} ${nextSelectedYear}`} />
                                <CalendarTable
                                    selectedMonth={nextSelectedMonth}
                                    selectedYear={nextSelectedYear}
                                    onSelectDate={onSelectDate}
                                    rowArray={nextCalendarTable}
                                />
                            </div>
                        </div>
                    </div>
                </Fragment>
            )}
        </div>
    );
};

export {Datepicker};

import React, {Fragment, useState, useRef, useEffect} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {ReactKeyControls} from '@cm-utils/react-key-controls';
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
const Datepicker: React.FC<DatepickerProps> = ({date, label, id}) => {
    const initialCalendar = createCalendarBase({weekNumbers: true});

    console.log(dateObjectToState(initialCalendar, date));

    const [showCal, setShowCal] = useState(true);
    const [state, setState] = useState(dateObjectToState(initialCalendar, date));
    const [dateValue, setDateValue] = useState('');
    const [curCalSize, setCurCalSize] = useState({});

    const calendars = useRef(null);
    const currentCal = useRef(null);
    const prevCal = useRef(null);
    const nextCal = useRef(null);

    const handleFocus = () => {
        setShowCal(true);
    };

    const getLastDayIndex = (dayArray, what) => {
        //const foundLastDayIndex = dayArray.findIndex((item, index) => (item.day === 1 ? index - 1 : false));
        const foundLastDayIndex = dayArray.findIndex((item, index) => item.day === 1);

        // console.log(what, dayArray);
        // console.log(what, foundLastDayIndex);

        const lastDayIndex = foundLastDayIndex === -1 ? dayArray.length - 1 : foundLastDayIndex - 1;

        // console.log('====last day - ' + what, dayArray[lastDayIndex].day);

        return dayArray[lastDayIndex].day;
    };

    const isSelectedDate = ({day, month, year}, type = '') => {
        const {selectedDate} = state;

        // console.log(prevCalendar[prevCalendar.length - 1].day);
        // console.log('isSelectedDate');

        if (type === 'changeCal') {
            console.log(day);
            return getLastDayIndex(prevCalendar) === day && selectedDate.month === month && selectedDate.year === year;
        }

        return selectedDate.day === day && selectedDate.month === month && selectedDate.year === year;
    };

    const onPrevious = (triggerMethod) => {
        const {selectedMonth, selectedYear} = state;

        const nextMonth = selectedMonth - 1;

        const newSelectedMonth = monthMinMax(nextMonth);

        const newSelectedYear = newSelectedMonth === 11 ? selectedYear - 1 : selectedYear;

        const prevCalendarMonth = monthMinMax(newSelectedMonth - 1);
        const nextCalendarMonth = monthMinMax(newSelectedMonth + 1);

        const prevCalendarYear = nextCalendarMonth === 1 ? newSelectedYear - 1 : newSelectedYear;
        const nextCalendarYear = nextCalendarMonth === 0 ? newSelectedYear + 1 : newSelectedYear;

        // const cal = document.querySelector('.c-datepicker__calendars');
        const cal = calendars.current;

        cal.setAttribute('style', 'transition: transform 0.3s ease; transform: translateX(135px)');

        const height = prevCal.current.querySelector('.calendar__table').clientHeight + 24;
        setCurCalSize({
            height,
        });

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

        if (triggerMethod === 'keyboard') {
            //console.log(lastDay);
            const dateBtns = [
                ...document.querySelectorAll('.c-datepicker__calendar:nth-child(2) .c-datepicker__day--btn'),
            ];
            const lastDateBtn = dateBtns[dateBtns.length - 1];
            // console.log(selectedMonth);
            // lastDateBtn.classList.add('is-selected');
            isSelectedDate(
                {
                    day: 31,
                    month: selectedMonth,
                    year: selectedYear,
                },
                'changeCal'
            );
        }
    };

    const onNext = (triggerMethod) => {
        const {selectedMonth, selectedYear} = state;

        const nextMonth = selectedMonth + 1;

        const newSelectedMonth = monthMinMax(nextMonth);

        const newSelectedYear = newSelectedMonth === 0 ? selectedYear + 1 : selectedYear;

        const prevCalendarMonth = monthMinMax(newSelectedMonth - 1);
        const nextCalendarMonth = monthMinMax(newSelectedMonth + 1);

        // console.log(nextCalendarMonth, newSelectedYear);

        const prevCalendarYear = nextCalendarMonth === 1 ? newSelectedYear - 1 : newSelectedYear;
        const nextCalendarYear = nextCalendarMonth === 0 ? newSelectedYear + 1 : newSelectedYear;

        // console.log(prevCalendarYear);

        // const cal = document.querySelector('.c-datepicker__calendars');
        const cal = calendars.current;

        cal.setAttribute('style', 'transition: transform 0.3s ease; transform: translateX(-494px)');

        const height = nextCal.current.querySelector('.calendar__table').clientHeight + 24;
        setCurCalSize({
            height,
        });

        cal.addEventListener('transitionend', () => {
            cal.setAttribute('style', 'transition: none; transform: translateX(-178px);');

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

            // console.log(currentCal.current.querySelector('.calendar__table').clientHeight + 24);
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

        // if (triggerMethod === 'keyboard') {
        //     const dateBtns = [
        //         ...document.querySelectorAll('.c-datepicker__calendar:nth-child(2) .c-datepicker__day--btn'),
        //     ];
        //     const lastDateBtn = dateBtns[0];
        //     lastDateBtn.classList.add('is-selected');
        // }
    };

    const onSelectDate = (selectedDate) => (event) => {
        const {day, year, month} = selectedDate;

        setDateValue(`${year}-${padString(`${month + 1}`)}-${padString(`${day}`)}`);

        document.querySelector('.is-selected.c-datepicker__day--btn').classList.remove('is-selected');

        event.target.classList.add('is-selected');
    };

    const {calendar, selectedMonth, selectedYear, prevCalendar, nextCalendar} = state;

    // console.log(prevCalendar);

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

    // useEffect(() => {
    //     if (currentCal.current === null) return;

    //     setCurCalSize({
    //         height: currentCal.current.clientHeight,
    //         width: currentCal.current.clientWidth - 20
    //     });
    // }, []);

    const displayKey = (key) => (event) => {
        event.preventDefault();

        if (
            key === 'arrowdown' &&
            (event.target.classList.contains('c-datepicker__input') ||
                event.target.classList.contains('c-datepicker__nav'))
        ) {
            //currentCal.current.querySelector('.is-first').focus();
            document.querySelector('.is-selected.c-datepicker__day--btn').focus();
        }
    };

    const onButtonKeys = ({day, month, year}, lastDay, lastDayPrevCal = null) => (event) => {
        const {key} = event;

        // if (key === "Escape") {
        //     this.setState(() => {
        //         return {
        //             isActive: false,
        //         };
        //     });
        // }

        const arrowControls = {
            ArrowUp: day - 7 <= 1 ? 1 : day - 7,
            ArrowLeft: day - 1,
            ArrowRight: day + 1,
            ArrowDown: day + 7 >= lastDay ? lastDay : day + 7,
            default: day,
        };

        if (!arrowControls[key]) {
            return;
        }

        const arrowModifier = arrowControls[key] || arrowControls.default;

        // setState(
        //     () => {
        //         return {
        //             ...state,
        //             selectedDate: {
        //                 day: arrowModifier,
        //                 month,
        //                 year,
        //             },
        //         };
        //     },
        //     () => {
        //         console.log(`${year}-${month}-${arrowModifier}`);
        //         document.querySelector(".is-selected.calendar-day").focus();
        //         // focus the selected item
        //     },
        // );

        // console.log('lastDayPrevCal', lastDayPrevCal);

        if (state.selectedDate.day === arrowModifier) {
            if (state.selectedDate.day === 1) {
                onPrevious('keyboard');
            } else {
                // onNext('keyboard');
            }
        } else {
            setState({
                ...state,
                selectedDate: {
                    day: arrowModifier,
                    month,
                    year,
                },
            });
        }

        // console.log(`${year}-${month}-${arrowModifier}`);
        //console.log(document.querySelector('.is-selected.c-datepicker__day--btn'));
        document.querySelector('.is-selected.c-datepicker__day--btn').classList.remove('is-selected');
        // document.querySelector('.is-selected.c-datepicker__day--btn').focus();
    };

    useEffect(() => {
        const focusableElement = document.querySelector('.is-selected.c-datepicker__day--btn');
        if (focusableElement === null) return;
        focusableElement.focus();
    });

    return (
        <ReactKeyControls
            keyMap={{
                arrowdown: displayKey('arrowdown'),
                arrowleft: displayKey('arrowleft'),
                arrowright: displayKey('arrowright'),
                arrowup: displayKey('arrowup'),
            }}>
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
                        <div style={curCalSize} className="c-datepicker__calendars-view">
                            <div ref={calendars} className="c-datepicker__calendars">
                                <div ref={prevCal} className="c-datepicker__calendar">
                                    <CalendarHeader
                                        currentMonthTitle={`${prevSelectedDisplayMonth} ${prevSelectedYear}`}
                                    />
                                    <CalendarTable
                                        selectedMonth={prevSelectedMonth}
                                        selectedYear={prevSelectedYear}
                                        onSelectDate={onSelectDate}
                                        rowArray={prevCalendarTable}
                                        onButtonKeys={() => {}}
                                        isSelectedDate={() => {}}
                                        focusable={false}
                                    />
                                </div>
                                <div ref={currentCal} className="c-datepicker__calendar">
                                    <CalendarHeader currentMonthTitle={`${selectedDisplayMonth} ${selectedYear}`} />
                                    <CalendarTable
                                        selectedMonth={selectedMonth}
                                        selectedYear={selectedYear}
                                        onSelectDate={onSelectDate}
                                        rowArray={rowArray}
                                        onButtonKeys={onButtonKeys}
                                        isSelectedDate={isSelectedDate}
                                        prevCalendarTable={prevCalendarTable}
                                    />
                                </div>
                                <div ref={nextCal} className="c-datepicker__calendar">
                                    <CalendarHeader
                                        currentMonthTitle={`${nextSelectedDisplayMonth} ${nextSelectedYear}`}
                                    />
                                    <CalendarTable
                                        selectedMonth={nextSelectedMonth}
                                        selectedYear={nextSelectedYear}
                                        onSelectDate={onSelectDate}
                                        rowArray={nextCalendarTable}
                                        onButtonKeys={() => {}}
                                        isSelectedDate={() => {}}
                                        focusable={false}
                                    />
                                </div>
                            </div>
                        </div>
                    </Fragment>
                )}
            </div>
        </ReactKeyControls>
    );
};

export {Datepicker};

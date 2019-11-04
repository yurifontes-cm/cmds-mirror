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
    date: DateTypes;
    label: string;
    id: string;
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

const displayMonth = (month) => {
    return months[month - 1].substr(0, 3);
};

const displayDate = (date) => {
    return date.toString().padStart(2, '0');
};

/**
 * The currentDate, currentMonth, currentYear is the value choosen and displayed in the input field.
 * The selectedDate, selectedMonth, selectedYear is the value selected and updated with the keyboard keys.
 */
const Datepicker = ({date, label, id, onDateChange}: DatepickerProps) => {
    // declare of ref
    const calendars = useRef(null);
    const currentCal = useRef(null);
    const prevCal = useRef(null);
    const nextCal = useRef(null);

    // init declaration of the calendar
    const initialCalendar = createCalendarBase({weekNumbers: true});

    // declare in state
    const [focusFalg, setFocusFlat] = useState(true);
    const [showCal, setShowCal] = useState(false);
    const [curCalSize, setCurCalSize] = useState({});
    const [cal, setCal] = useState(dateObjectToState(initialCalendar, date));
    const [dateValue, setDateValue] = useState(`${displayDate(date.day)} ${displayMonth(date.month)} ${date.year} `);

    const {calendar, selectedMonth, selectedYear, prevCalendar, nextCalendar} = cal;

    // current month
    const selectedCalenderTable = generateCalendarTableArray(calendar);
    const selectedDisplayMonth = months[selectedMonth] || months[months.length - 1];
    // get the last day of the current month
    const [lastLine] = selectedCalenderTable.slice(-1);
    const selectedMonthLastDate = getLastDayIndex(lastLine);

    // prev month
    const prevCalenderTable = generateCalendarTableArray(prevCalendar);
    const prevSelectedMonth = monthMinMax(selectedMonth - 1);
    const prevSelectedDisplayMonth = months[prevSelectedMonth] || months[months.length - 1];
    const prevSelectedYear = prevSelectedMonth === 11 ? selectedYear - 1 : selectedYear;
    // get the last day of the prev month
    const [prevLastLine] = prevCalenderTable.slice(-1);
    const prevSelectedMonthLastDate = getLastDayIndex(prevLastLine);

    // next month
    const nextCalenderTable = generateCalendarTableArray(nextCalendar);
    const nextSelectedMonth = monthMinMax(selectedMonth + 1);
    const nextSelectedDisplayMonth = months[nextSelectedMonth] || months[months.length - 1];
    const nextSelectedYear = nextSelectedMonth === 0 ? selectedYear + 1 : selectedYear;
    // get the last day of the next month
    const [nextLastLine] = nextCalenderTable.slice(-1);
    const nextSelectedMonthLastDate = getLastDayIndex(nextLastLine);

    const handleInputFocus = () => {
        setShowCal(true);
    };

    const updateCalHeight = (ele) => {
        setCurCalSize({
            height: ele.clientHeight + 80,
        });
    };

    const onCalChange = ({
        updatedDay,
        updatedMonth,
        updatedYear,
        direction,
    }: {
        updatedDay: number;
        updatedMonth: number;
        updatedYear: number;
        direction: 'prev' | 'next';
    }) => {
        const changedMonth = direction === 'prev' ? prevSelectedMonth - 1 : nextSelectedMonth + 1;
        const calMonth = monthMinMax(changedMonth);
    };

    const onPrevious = (updatedDay, updatedMonth, updatedYear) => {
        const prevCalMonth = monthMinMax(prevSelectedMonth - 1);
        const prevCalYear = prevCalMonth === 11 ? prevSelectedYear - 1 : prevSelectedYear;

        calendars.current.setAttribute('style', 'transition: transform 0.3s ease; transform: translateX(158px)');

        updateCalHeight(prevCal.current.querySelector('.c-datepicker__calendar-table'));

        calendars.current.setAttribute('style', 'transition: none; transform: translateX(-178px)');
        setCal({
            ...cal,
            calendar: initialCalendar({
                year: updatedYear,
                month: updatedMonth,
            }),
            prevCalendar: initialCalendar({
                year: prevCalYear,
                month: prevCalMonth,
            }),
            nextCalendar: initialCalendar({
                year: selectedYear,
                month: selectedMonth,
            }),
            selectedDate: updatedDay,
            selectedMonth: updatedMonth,
            selectedYear: updatedYear,
        });

        return;
    };

    const onNext = (updatedDay, updatedMonth, updatedYear) => {
        const nextCalMonth = monthMinMax(nextSelectedMonth + 1);
        const nextCalYear = nextCalMonth === 0 ? nextSelectedYear + 1 : nextSelectedYear;

        calendars.current.setAttribute('style', 'transition: transform 0.3s ease; transform: translateX(-514px)');

        updateCalHeight(nextCal.current.querySelector('.c-datepicker__calendar-table'));

        calendars.current.setAttribute('style', 'transition: none; transform: translateX(-178px);');

        setCal({
            ...cal,
            calendar: initialCalendar({
                year: updatedYear,
                month: updatedMonth,
            }),
            prevCalendar: initialCalendar({
                year: selectedYear,
                month: selectedMonth,
            }),
            nextCalendar: initialCalendar({
                year: nextCalYear,
                month: nextCalMonth,
            }),
            selectedDate: updatedDay,
            selectedMonth: updatedMonth,
            selectedYear: updatedYear,
        });
    };

    const onSelectDate = ({day, month, year}) => () => {
        setCal({
            ...cal,
            selectedDate: day,
            selectedMonth: month,
            selectedYear: year,
            currentDate: day,
            currentMonth: month,
            currentYear: year,
        });

        setDateValue(`${displayDate(day)} ${displayMonth(month + 1)} ${year}`);

        onDateChange({day, month, year});
    };

    const onChangeDate = ({day, month, year}) => {
        // update the focusFlag first
        setFocusFlat(true);

        console.log(day, month, year);

        const prevCalMonth = monthMinMax(month - 1);
        const prevCalYear = prevCalMonth === 11 ? year - 1 : year;

        setCal({
            ...cal,
            calendar: initialCalendar({
                year: year,
                month,
            }),
            selectedDate: day,
            selectedMonth: month,
            selectedYear: year,
            currentDate: day,
            currentMonth: month,
            currentYear: year,
        });

        setDateValue(`${displayDate(day)} ${displayMonth(month + 1)} ${year}`);

        onDateChange({day, month, year});
    };

    // set .is-selected in the button
    const isSelectedDate = ({day, month, year}) => {
        const {selectedDate, selectedMonth, selectedYear} = cal;

        return selectedDate === day && selectedMonth === month && selectedYear === year;
    };

    // set .is-current in the button
    const isCurrentDate = ({day, month, year}) => {
        const {currentDate, currentMonth, currentYear} = cal;

        return currentDate === day && currentMonth === month && currentYear === year;
    };

    // when pressed keyboard key on each date
    const onButtonKeys = ({day, month, year}) => (event: React.KeyboardEvent<HTMLDivElement>) => {
        // update the focusFlag first
        setFocusFlat(false);

        const {key} = event;

        const arrowControls = {
            ArrowUp: day - 7,
            ArrowDown: day + 7,
            ArrowLeft: day - 1,
            ArrowRight: day + 1,
        };

        if (!arrowControls.hasOwnProperty(key)) {
            return;
        }

        // const arrowModifier = arrowControls[key] || arrowControls.default;
        // const arrowModifier = arrowControls[key];

        // for current month
        let updatedDay = arrowControls[key];
        let updatedMonth = month;
        let updatedYear = year;

        // for prev month
        if (updatedDay < 1) {
            updatedDay = prevSelectedMonthLastDate;
            updatedMonth = prevSelectedMonth;
            updatedYear = prevSelectedYear;

            onPrevious(updatedDay, updatedMonth, updatedYear);
        } else if (updatedDay > selectedMonthLastDate) {
            updatedDay = 1;
            updatedMonth = nextSelectedMonth;
            updatedYear = nextSelectedYear;

            onNext(updatedDay, updatedMonth, updatedYear);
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
        onPrevious(prevSelectedMonthLastDate, prevSelectedMonth, prevSelectedYear);
    };

    const handleNext = () => {
        onNext(1, nextSelectedMonth, nextSelectedYear);
    };

    const handleClickOutside = () => {
        setShowCal(false);
    };

    // requies this when press keys and updated the state, it will do the focus.
    useEffect(() => {
        if (focusFalg) return;

        const focusableElement = document.querySelector('.is-selected.c-datepicker__day--btn');

        if (focusableElement == null || !focusableElement.classList.contains('is-selected')) return;

        focusableElement.focus();
    });

    // set the initial height of the calendar
    // mark the current date in the calendar
    useEffect(() => {
        if (currentCal.current == null) return;

        // update height
        updateCalHeight(currentCal.current.querySelector('.c-datepicker__calendar-table'));

        // mark the current date
        setCal({
            ...cal,
            currentDate: parseInt(date.day),
            currentMonth: parseInt(date.month) - 1,
            currentYear: parseInt(date.year),
        });
    }, [showCal]);

    useEffect(() => {
        if (!currentCal.current) return;

        updateCalHeight(currentCal.current.querySelector('.c-datepicker__calendar-table'));
    }, [cal]);

    return (
        <ReactClickOutside id="datepicker" callback={handleClickOutside}>
            <div className="c-datepicker">
                <div className="c-datepicker__input-wrapper">
                    <DateInput
                        onChangeDate={onChangeDate}
                        onFocus={handleInputFocus}
                        id={id}
                        label={label}
                        dateValue={dateValue}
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
                                        calendar={prevCalenderTable}
                                        // focusable={false}
                                    />
                                </div>
                                <div ref={currentCal} className="c-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${selectedDisplayMonth} ${selectedYear}`} />
                                    <CalendarTable
                                        calendar={selectedCalenderTable}
                                        selectedMonth={selectedMonth}
                                        selectedYear={selectedYear}
                                        isCurrentDate={isCurrentDate}
                                        isSelectedDate={isSelectedDate}
                                        onSelectDate={onSelectDate}
                                        onButtonKeys={onButtonKeys}
                                    />
                                </div>
                                <div ref={nextCal} className="c-datepicker__calendar">
                                    <CalendarHeader monthTitle={`${nextSelectedDisplayMonth} ${nextSelectedYear}`} />
                                    <CalendarTable
                                        selectedMonth={nextSelectedMonth}
                                        selectedYear={nextSelectedYear}
                                        calendar={nextCalenderTable}
                                        // focusable={false}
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

import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {CalendarGrid} from './CalendarGrid';
import {
    isDisabledDate,
    createCalendarBase,
    toJsMonth,
    toHumanMonth,
    getInitialCalendar,
    convertDateObjectToJsDate,
    convertKeyboardDateToJsDate,
    getPreviousCalendarMonth,
    getNextCalendarMonth,
    generateCalendars,
} from './CalendarUtils';
import {ArrowRightIcon} from '@cmds/icon';
import {KeyDateInformation} from './CalendarGrid';

import './Calendar.scss';

export interface DateType {
    year: number;
    month: number;
    day: number;
}

interface KeyDown extends DateType {
    key?: string;
}

interface CalendarProps {
    /** A date object day/month/year to select. If no actual date selected, don't set day. */
    date?: Partial<DateType>,
    /** Id for automatic qa hook */
    id: string;
    /** A date object day/month/year of dates to disable  efore */
    disabledDatesBefore?: DateType;
    /** A date object day/month/year of dates to disable after */
    disabledDatesAfter?: DateType;
    /** Callback which returns day/month/year when a date is selected */
    onSelectDate: (date: DateType) => void;
    /** Callback which returns day/month/year whenever a keyboard update happens */
    onKeyboardUpdate?: (date?: DateType) => void;
    /** Callback for any key press on the calendar buttons */
    onKeyDown?: (keyData?: KeyDown) => void;
    /** Number of months to display currently accepts 'one' and 'two' */
    numberOfMonths?: 'one' | 'two';
    /** Callback whenever the months are navigated next/previous */
    onNavigateMonths?: () => void;
}

const Calendar = ({
    numberOfMonths = 'one',
    disabledDatesBefore,
    disabledDatesAfter,
    id,
    date = {month: undefined, year: undefined, day: undefined},
    onSelectDate,
    onKeyboardUpdate = () => {},
    onKeyDown = () => {},
    onNavigateMonths = () => {},
}: CalendarProps) => {

    const {month, day, year} = date;

    const initialCalendarDate = getInitialCalendar({month, year});

    const [calendarDate, setCalendarDate] = useState(initialCalendarDate);
    const [keyboardCalendarDate, setKeyboardCalendarDate] = useState<DateType | null>(null);

    const updateKeyboardDate = ({day: keyboardDay, month: keyboardMonth, year: keyboardYear}: DateType) => {

        const humanKeyboardMonth = toHumanMonth(keyboardMonth);

        if (isDisabledDate({day: keyboardDay, month: humanKeyboardMonth, year: keyboardYear}, disabledDatesBefore, disabledDatesAfter)) {
            return;
        }

        onKeyboardUpdate({day: keyboardDay, month: humanKeyboardMonth, year: keyboardYear});

        setKeyboardCalendarDate({
            year: keyboardYear,
            month: humanKeyboardMonth,
            day: keyboardDay,
        });
    }

    const calendars = generateCalendars(calendarDate);

    const onNextClick = () => {
        const nextCalendarMonth = getNextCalendarMonth(calendarDate);

        setCalendarDate(nextCalendarMonth);
        onNavigateMonths();
    }

    const onPreviousClick = () => {
        const previousCalendarMonth = getPreviousCalendarMonth(calendarDate);

        setCalendarDate(previousCalendarMonth);
        onNavigateMonths();
    }

    const onNavigateKeys = ({day: navigateDay, month: navigateMonth, year: navigateYear, daysInMonth}: KeyDateInformation)=> (event: React.KeyboardEvent) => {

        const {key} = event;

        onKeyDown({day: navigateDay, month: toHumanMonth(navigateMonth), year: navigateYear, key});

        // prevent scroll
        if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'ArrowLeft' || key === 'ArrowRight') {
            event.preventDefault();
        }

        const arrowControls: {[key: string]: number} = {
            ArrowUp: navigateDay - 7,
            ArrowDown: navigateDay + 7,
            ArrowLeft: navigateDay - 1,
            ArrowRight: navigateDay + 1,
        };

        if (!arrowControls.hasOwnProperty(key)) {
            return;
        }

        const updateCandidate = arrowControls[key];

        if (updateCandidate <= 0) {
            const previousCalendarMonth = getPreviousCalendarMonth(calendarDate);

            setCalendarDate(previousCalendarMonth);

            const createCalendar = createCalendarBase({weekNumbers: true});

            const previousCalendarDay = createCalendar({month: previousCalendarMonth.month,
                year: previousCalendarMonth.year}).filter((calendarDay) => !calendarDay.siblingMonth).length;

            updateKeyboardDate({
                month: previousCalendarMonth.month,
                year: previousCalendarMonth.year,
                day: previousCalendarDay,
            });
            // set the keyboard to the last day
            return;
        }

        if (updateCandidate > daysInMonth) {

            const nextCalendarMonth = getNextCalendarMonth(calendarDate);

            setCalendarDate(nextCalendarMonth);

            updateKeyboardDate({
                month: nextCalendarMonth.month,
                year: nextCalendarMonth.year,
                day: 1,
            });
            return;
        }

        if (updateCandidate > 0 && updateCandidate <= daysInMonth) {

            updateKeyboardDate({
                month: navigateMonth,
                year: navigateYear,
                day: updateCandidate,
            });
        }

    }

    useEffect(() => {

        if (keyboardCalendarDate !== null) {
            const focusableElement = document.querySelector('.cmds-calendar__day-button.is-keyboard-active');

            (focusableElement as HTMLElement).focus();
        }
    }, [keyboardCalendarDate]);

    const onClickDate = ({day: clickedDay, month: clickedMonth, year: clickedYear}: DateType) => {
        const update = {day: clickedDay, month: toHumanMonth(clickedMonth), year: clickedYear};

        onSelectDate(update);

        setKeyboardCalendarDate(update)
    }


    return (
        <div
            className={classNames({
            'cmds-calendar': true,
            [`cmds-calendar--months-${numberOfMonths}`]: true,
            [`cmds-calendar-qa-${id}`]: true,
        })} tabIndex={0}>
            <div>
                <div className="cmds-calendar__nav">
                    <button
                        className="cmds-calendar__nav-button qa-cmds-calendar-nav-previous cmds-calendar__nav-button-previous" onClick={onPreviousClick} type="button">
                        <ArrowRightIcon size="16" />
                    </button>
                    <button
                        className="cmds-calendar__nav-button qa-cmds-calendar-nav-forward cmds-calendar__nav-button-next" onClick={onNextClick} type="button">
                        <ArrowRightIcon size="16" />
                    </button>
                </div>
                <div className="cmds-calendar__content">
                    <div className="cmds-calendar__months">
                        {calendars.map((calendar, calendarsIndex) => {

                            const currentCalendarDate = new Date(calendar.year, calendar.month, 1);

                            const currentCalendarMonth = currentCalendarDate.toLocaleDateString('en-US', {month: 'long'});

                            return (
                                <div className="cmds-calendar__inner" key={calendarsIndex}>
                                    <div className="cmds-calendar__heading">{currentCalendarMonth} {calendar.year}</div>
                                    <CalendarGrid
                                        disabledDatesBefore={convertDateObjectToJsDate(disabledDatesBefore)}
                                        disabledDatesAfter={convertDateObjectToJsDate(disabledDatesAfter)}
                                        selectedDay={day}
                                        selectedMonth={month !== undefined ? toJsMonth(month) : month}
                                        selectedYear={year}
                                        keyboardSelected={convertKeyboardDateToJsDate(keyboardCalendarDate)}
                                        daysInMonth={calendar.daysInMonth}
                                        calendar={calendar.dayRows}
                                        onClickDate={onClickDate}
                                        onNavigateKeys={onNavigateKeys}
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export {Calendar};
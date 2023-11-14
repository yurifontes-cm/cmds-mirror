import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import {CalendarGrid} from './CalendarGrid';
import {useCalendarKeys} from './useCalendarKeys';
import {getDateDifferential} from '@cm-utils/get-date-differential';
import {isDateWithinRange} from '@cm-utils/is-date-within-range';
import {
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

import './Calendar.pcss';

export interface DateType {
    year: number;
    month: number;
    day: number;
}

type SingleCalendar = {
    /** A date object `{day, month, year}` to select. If no actual date selected, don’t set day. */
    date?: Partial<DateType>,
    /** Multi date selection start date `{day, month, year}`. */
    startDate?: Partial<DateType>,
    /** Multi date selection end date `{day, month, year}`. */
    endDate?: Partial<DateType>,
    /** Specifies the type of Calendar. */
    type: 'single-date',
    /** A unique identifier for the component. Adds a qa hook. */
    id: string;
    /** A date object `{day, month, year}` of dates to disable before.  */
    disabledDatesBefore?: DateType;
    /** A date object `{day, month, year}` of dates to disable after. */
    disabledDatesAfter?: DateType;
    /** Custom function to disable specific days */
    disabledDatesBy?: (date: DateType) => boolean;
    /** Shows the previous months days on the calendar */
    isSiblingMonthsVisible?: boolean;
    /** Shows the navigation arrow for the previous month */
    isMonthNavigationPreviousVisible?: boolean;
    /** Shows the navigation arrow for the next month */
    isMonthNavigationNextVisible?: boolean;
    /** Number of months to display. */
    numberOfMonths?: 'one' | 'two';
    /** Callback for any key press on the Calendar buttons */
    onKeyDown?: (keyData?: KeyDown) => void;
    /** Callback which exposes {day, month, year} whenever a keyboard update happens */
    onKeyboardUpdate?: (date?: DateType) => void;
    /** Callback whenever the months are navigated next/previous */
    onNavigateMonths?: () => void;
    /** Callback which exposes {day, month, year} when a date is selected */
    onSelectDate: (date: DateType) => void;
    /** Callback for the start date selection */
    onSelectStartDate?: (date: Partial<DateType>) => void;
     /** Callback for the end date selection */
    onSelectEndDate?: (date: Partial<DateType>) => void;
    /** Explicitly creates a qa hook with qa- instead of using the auto-generated qa hook. */
    qaOverride?: string;
};

type RangedCalendar = {
    /** A date object `{day, month, year}` to select. If no actual date selected, don’t set day. */
    date?: Partial<DateType>,
    /** Multi date selection start date `{day, month, year}`. */
    startDate?: Partial<DateType>,
    /** Multi date selection end date `{day, month, year}`. */
    endDate?: Partial<DateType>,
    /** Specifies the type of Calendar. */
    type: 'multi-date',
    /** A unique identifier for the component. Adds a qa hook. */
    id: string;
    /** A date object `{day, month, year}` of dates to disable before.  */
    disabledDatesBefore?: DateType;
    /** A date object `{day, month, year}` of dates to disable after. */
    disabledDatesAfter?: DateType;
    /** Custom function to disable specific days */
    disabledDatesBy?: (date: DateType) => boolean;
    /** Shows the previous months days on the calendar */
    isSiblingMonthsVisible?: boolean;
    /** Shows the navigation arrow for the previous month */
    isMonthNavigationPreviousVisible?: boolean;
    /** Shows the navigation arrow for the next month */
    isMonthNavigationNextVisible?: boolean;
    /** Number of months to display. */
    numberOfMonths?: 'one' | 'two';
    /** Callback for any key press on the Calendar buttons */
    onKeyDown?: (keyData?: KeyDown) => void;
    /** Callback which exposes {day, month, year} whenever a keyboard update happens */
    onKeyboardUpdate?: (date?: DateType) => void;
    /** Callback whenever the months are navigated next/previous */
    onNavigateMonths?: () => void;
    /** Callback which exposes {day, month, year} when a date is selected */
    onSelectDate?: (date: DateType) => void;
    /** Callback for the start date selection */
    onSelectStartDate: (date: Partial<DateType>) => void;
     /** Callback for the end date selection */
    onSelectEndDate: (date: Partial<DateType>) => void;
    /** Explicitly creates a qa hook with qa- instead of using the auto-generated qa hook. */
    qaOverride?: string;
};

type CalendarProps = SingleCalendar | RangedCalendar;

export interface KeyDown extends DateType {
    key?: string;
}

export type CalendarType = 'single-date' | 'multi-date';

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(({
    date = {month: undefined, year: undefined, day: undefined},
    disabledDatesBefore,
    disabledDatesAfter,
    disabledDatesBy = () => false,
    endDate = {month: undefined, year: undefined, day: undefined},
    id,
    isSiblingMonthsVisible = false,
    isMonthNavigationPreviousVisible = true,
    isMonthNavigationNextVisible = true,
    numberOfMonths = 'one',
    onSelectDate = () => {},
    onKeyboardUpdate = () => {},
    onKeyDown = () => {},
    onNavigateMonths = () => {},
    onSelectStartDate,
    onSelectEndDate,
    startDate = {month: undefined, year: undefined, day: undefined},
    type = 'single-date',
    qaOverride,
}: CalendarProps, ref) => {

    const {month, day, year} = date;

    const {month: startMonth, year: startYear, day: startDay} = startDate;

    const initialCalendarDate = getInitialCalendar({month, year});

    const [calendarDate, setCalendarDate] = useState(initialCalendarDate);

    const calendars = generateCalendars(calendarDate);

    const [_, currentlyVisibleCalendar] = calendars;

    const {onNavigateKeys, keyboardCalendarDate, setKeyboardCalendarDate} = useCalendarKeys({
        onKeyDown,
        id,
        onKeyboardUpdate,
        calendarDate,
        setCalendarDate,
        currentlyVisibleCalendar,
    });

    useEffect(() => {

        if (type === 'single-date') {

            const nextInitialCalendarDate = getInitialCalendar({month, year});

            setCalendarDate(nextInitialCalendarDate);

            if (day !== undefined) {
                // this updates the keyboard calendar date
                setKeyboardCalendarDate({
                    year: year!,
                    month: month!,
                    day: day!,
                });
            }

        }

    }, [year, month, type, day, setKeyboardCalendarDate]);

    useEffect(() => {

        if (type === 'multi-date') {
            const nextInitialCalendarDate = getInitialCalendar({month: startMonth, year: startYear});

            setCalendarDate(nextInitialCalendarDate);

            if (startDay !== undefined) {
                setKeyboardCalendarDate({
                    year: startYear!,
                    month: startMonth!,
                    day: startDay!,
                });
            }
        }

    }, [startYear, startMonth, startDay, type, setKeyboardCalendarDate]);

    const onNextClick = () => {
        const nextCalendarMonth = getNextCalendarMonth(calendarDate);

        setCalendarDate(nextCalendarMonth);
        setKeyboardCalendarDate(null);
        onNavigateMonths();
    }

    const onPreviousClick = () => {
        const previousCalendarMonth = getPreviousCalendarMonth(calendarDate);

        setCalendarDate(previousCalendarMonth);
        setKeyboardCalendarDate(null);
        onNavigateMonths();
    }

    const onClickDateRange = ({day: clickedDay, month: clickedMonth, year: clickedYear}: DateType) => {
        const update = {day: clickedDay, month: toHumanMonth(clickedMonth), year: clickedYear};

        const isWithinRange = isDateWithinRange({
            date: update,
            comparisonStartDate: startDate,
            comparisonEndDate: endDate,
        });

        // if its all set, or nothing has been set, just update the start,
        if (startDate.day === undefined && endDate.day === undefined || isWithinRange) {
            onSelectStartDate!(update);
            setKeyboardCalendarDate(update);

            return;
        };

        // if its outside, and the end day has been set
        if (!isWithinRange && endDate.day !== undefined) {
            onSelectStartDate!(update);
            setKeyboardCalendarDate(update);
            const emptyEndDate = {
                day: undefined,
                month: undefined,
                year: undefined,
            };

            onSelectEndDate!(emptyEndDate);
            return;
        }

        // if start day is defined, and you try to set end day before it. set start date
        if (startDate.day !== undefined && getDateDifferential({comparisonDateA: (startDate as DateType), comparisonDateB: update}) === 1) {
            onSelectStartDate!(update);
            setKeyboardCalendarDate(update);
            return;
        }

        // if its outside and the end day hasn't been set
        if (!isWithinRange && endDate.day === undefined) {
            onSelectEndDate!(update);
            setKeyboardCalendarDate(update);
        }
    }

    const onClickDate = ({day: clickedDay, month: clickedMonth, year: clickedYear}: DateType) => {
        const update = {day: clickedDay, month: toHumanMonth(clickedMonth), year: clickedYear};

        onSelectDate(update);
        setKeyboardCalendarDate(update);
    }

    return (
        <div
            className={classNames({
            'cmds-calendar': true,
            [`cmds-calendar--months-${numberOfMonths}`]: true,
            [`qa-calendar-${id}`]: !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        })}>
            <span className="cmds-g-visuallyhidden">
                Press the tab key to enter the calendar grid. The arrow keys control the date. Enter/Space to accept a date.
            </span>
            <div className="cmds-calendar__inner">
                <div className="cmds-calendar__nav">
                    {isMonthNavigationPreviousVisible ? <button
                        className="cmds-calendar__nav-button qa-cmds-calendar-nav-previous cmds-calendar__nav-button-previous" onClick={onPreviousClick} type="button">
                        <ArrowRightIcon size="16" />
                    </button> : null}
                    {isMonthNavigationNextVisible ? <button
                        className="cmds-calendar__nav-button qa-cmds-calendar-nav-forward cmds-calendar__nav-button-next" onClick={onNextClick} type="button">
                        <ArrowRightIcon size="16" />
                    </button> : null}
                </div>
                <div className="cmds-calendar__content">
                    <div
                        ref={ref}
                        className={classNames({
                        'cmds-calendar__months': true,
                        [`js-calendar-${id}`]: true,
                    })}>
                        {calendars.map((calendar, calendarsIndex) => {

                            const currentCalendarDate = new Date(calendar.year, calendar.month, 1);

                            const currentCalendarMonth = currentCalendarDate.toLocaleDateString('en-US', {month: 'long'});

                            return (
                                <div
                                    className={classNames({
                                    'cmds-calendar__display-month': true,
                                    'is-month-hidden': numberOfMonths === 'one' && calendarsIndex !== 1 || numberOfMonths === 'two' && (calendarsIndex === 0 || calendarsIndex === 3),
                                    [`cmds-calendar__display-monthIndex-${calendar.month}`]: true,
                                    [`cmds-calendar__display-calendarIndex-${calendarsIndex}`]: true,
                                })} key={calendarsIndex}>
                                    <div className="cmds-calendar__heading">{currentCalendarMonth} {calendar.year}</div>
                                    <CalendarGrid
                                        disabledDatesBy={disabledDatesBy}
                                        disabledDatesBefore={convertDateObjectToJsDate(disabledDatesBefore)}
                                        disabledDatesAfter={convertDateObjectToJsDate(disabledDatesAfter)}
                                        isSiblingMonthsVisible={isSiblingMonthsVisible}
                                        startDate={startDate}
                                        endDate={endDate}
                                        selectedDay={day}
                                        calendarDate={calendarDate}
                                        selectedMonth={month !== undefined ? toJsMonth(month) : month}
                                        selectedYear={year}
                                        keyboardSelected={convertKeyboardDateToJsDate(keyboardCalendarDate)}
                                        daysInMonth={calendar.daysInMonth}
                                        calendar={calendar.dayRows}
                                        onClickDate={type === 'single-date' ? onClickDate : onClickDateRange}
                                        onNavigateKeys={onNavigateKeys}
                                        type={type}
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
});

Calendar.propTypes = {
    /** A date object `{day, month, year}` to select. If no actual date selected, don’t set day. */
    date: PropTypes.shape({
        month: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
        year: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
        day: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
    }),
    /** Multi date selection start date `{day, month, year}`. */
    startDate: PropTypes.shape({
        month: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
        year: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
        day: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
    }),
    // /** Multi date selection end date `{day, month, year}`. */
    endDate: PropTypes.shape({
        month: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
        year: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
        day: PropTypes.oneOfType([
            PropTypes.number,
            PropTypes.any,
        ]),
    }),
    /** Specifies the type of Calendar. */
    // type: PropTypes.any,
    type: PropTypes.oneOfType([PropTypes.oneOf([
        'single-date',
        'multi-date',
    ]), PropTypes.any]),
    /** A unique identifier for the component. Adds a qa hook. */
    id: PropTypes.string.isRequired,
    /** A date object `{day, month, year}` of dates to disable before.  */
    disabledDatesBefore: PropTypes.oneOfType([PropTypes.shape({
        month: PropTypes.number,
        year: PropTypes.number,
        day: PropTypes.number,
    }), PropTypes.any]),
    // /** A date object `{day, month, year}` of dates to disable after. */
    disabledDatesAfter: PropTypes.oneOfType([PropTypes.shape({
        month: PropTypes.number,
        year: PropTypes.number,
        day: PropTypes.number,
    }), PropTypes.any]),
    /** Custom function to disable specific days */
    disabledDatesBy: PropTypes.func,
    /** Shows the previous months days on the calendar */
    isSiblingMonthsVisible: PropTypes.bool,
    /** Number of months to display. */
    numberOfMonths: PropTypes.oneOf(['one', 'two']),
    /** Callback for any key press on the Calendar buttons */
    onKeyDown: PropTypes.func,
    /** Callback which exposes {day, month, year} whenever a keyboard update happens */
    onKeyboardUpdate: PropTypes.func,
    /** Callback whenever the months are navigated next/previous */
    onNavigateMonths: PropTypes.func,
    /** Callback which exposes {day, month, year} when a date is selected */
    onSelectDate: PropTypes.func,
    /** Callback for the start date selection */
    onSelectStartDate: PropTypes.oneOfType([PropTypes.func, PropTypes.any]),
    //  /** Callback for the end date selection */
    onSelectEndDate: PropTypes.oneOfType([PropTypes.func, PropTypes.any]),
    /** Explicitly creates a qa hook with qa- instead of using the auto-generated qa hook. */
    qaOverride: PropTypes.string,
}

export {Calendar}

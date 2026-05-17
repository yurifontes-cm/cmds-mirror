import React from 'react';
import classNames from 'classnames';
import {isDateWithinRange} from '@cm-utils/is-date-within-range';
import {CalendarGridDayHeadings} from './CalendarGridDayHeadings';
import {isSelectedDate, isDisabledDate, isKeyboardSelectedDate, toHumanMonth, toJsMonth} from './CalendarUtils';
import {DateType, CalendarType} from './Calendar';
import {YearMonth} from './useCalendarKeys';

interface CalendarRow extends DateType {
    // a sibling month is a month that is not the current month
    siblingMonth?: boolean;
}

export interface KeyDateInformation extends DateType {
    daysInMonth: number;
}

interface CalendarGridProps {
    type: CalendarType;
    // an array of arrays
    calendar: CalendarRow[][];
    // there might be nothing selected
    selectedYear?: number;
    selectedDay?: number;
    selectedMonth?: number;
    daysInMonth: number;
    isSiblingMonthsVisible: boolean;
    startDate: Partial<DateType>;
    endDate: Partial<DateType>;
    keyboardSelected?: DateType | null;
    // an object showing what days before a date should be disabled
    disabledDatesBefore?: DateType;
    // an object showing what days after a date should be disabled
    disabledDatesAfter?: DateType;
    // what happens when you click on a button
    onClickDate: (date: DateType) => void;
    // what happens when you hit a key while a button is focused
    onNavigateKeys: (date: KeyDateInformation) => (event: React.KeyboardEvent) => void;
    disabledDatesBy?: (date: DateType) => boolean;
    calendarDate: YearMonth;
}

/**
 * Renders a series of buttons in rows, we can calculate height based on the size of a button and the number of rows
 */
const CalendarGrid = ({
    type,
    startDate,
    endDate,
    keyboardSelected,
    disabledDatesBefore,
    daysInMonth,
    disabledDatesAfter,
    disabledDatesBy = () => false,
    selectedYear,
    selectedDay,
    selectedMonth,
    calendar,
    onClickDate,
    onNavigateKeys,
    isSiblingMonthsVisible,
    calendarDate,
}: CalendarGridProps) => {
    return (
        <table role="presentation" className="cmds-calendar__grid">
            <thead>
                <CalendarGridDayHeadings />
            </thead>
            <tbody>
                {calendar.map((row, calendarIndex) => (
                    <tr key={calendarIndex}>
                        {row.map(({day, month, year, siblingMonth}: CalendarRow, rowIndex: number) => {
                            const date = {
                                day,
                                month,
                                year,
                            };

                            const isWithinRange =
                                type === 'single-date' || startDate.month === undefined || endDate.month === undefined
                                    ? false
                                    : isDateWithinRange({
                                          date,
                                          comparisonStartDate: {
                                              day: startDate.day,
                                              month: toJsMonth(startDate.month),
                                              year: startDate.year,
                                          },
                                          comparisonEndDate: {
                                              day: endDate.day,
                                              month: toJsMonth(endDate.month),
                                              year: endDate.year,
                                          },
                                      });

                            const isSelectedStartDate =
                                type === 'single-date' || isWithinRange || startDate.month === undefined
                                    ? false
                                    : isSelectedDate(date, {
                                          day: startDate.day,
                                          month: toJsMonth(startDate.month),
                                          year: startDate.year,
                                      });

                            const isSelectedEndDate =
                                type === 'single-date' || isWithinRange || endDate.month === undefined
                                    ? false
                                    : isSelectedDate(date, {
                                          day: endDate.day,
                                          month: toJsMonth(endDate.month),
                                          year: endDate.year,
                                      });

                            const isCurrentlySelectedDate =
                                type === 'multi-date'
                                    ? false
                                    : isSelectedDate(date, {
                                          day: selectedDay,
                                          month: selectedMonth,
                                          year: selectedYear,
                                      });

                            const {month: calendarDateMonth, year: calendarDateYear} = calendarDate;

                            const isVisibleFirstDate =
                                calendarDateMonth === month && calendarDateYear === year && day === 1;

                            const isKeyboardSelected = isKeyboardSelectedDate(date, keyboardSelected);

                            const shouldKeyboardSelectFirstDay =
                                selectedDay === undefined && keyboardSelected === null && isVisibleFirstDate;

                            const isDisabled =
                                disabledDatesBy(date) || isDisabledDate(date, disabledDatesBefore, disabledDatesAfter);

                            return siblingMonth ? (
                                <React.Fragment key={`${year}-${toHumanMonth(month)}-${day}`}>
                                    {isSiblingMonthsVisible ? (
                                        <td
                                            key={rowIndex}
                                            className={classNames({
                                                'cmds-calendar__day-button': true,
                                                'is-keyboard-active': false,
                                                'is-cell-button': true,
                                                [`qa-cmds-calendar-cell-${year}-${toHumanMonth(month)}-${day}`]: true,
                                            })}>
                                            <button
                                                type="button"
                                                disabled={true}
                                                tabIndex={-1}
                                                className={classNames({
                                                    'cmds-calendar__day-button': true,
                                                    [`js-cmds-calendar-month-${toHumanMonth(month)}`]: true,
                                                    [`js-cmds-calendar-day-${day}`]: true,
                                                    'is-sibling-month': true,
                                                    [`qa-cmds-calendar-${year}-${toHumanMonth(month)}-${day}`]: true,
                                                })}>
                                                {day}
                                            </button>
                                        </td>
                                    ) : (
                                        <td key={rowIndex} />
                                    )}
                                </React.Fragment>
                            ) : (
                                <td
                                    key={rowIndex}
                                    tabIndex={isDisabled && isKeyboardSelected ? 0 : -1}
                                    role={isDisabled ? 'button' : undefined}
                                    onKeyDown={isDisabled ? onNavigateKeys({day, month, year, daysInMonth}) : () => {}}
                                    className={classNames({
                                        'cmds-calendar__day-button': isDisabled,
                                        'is-keyboard-active': isKeyboardSelected && isDisabled,
                                        'is-cell-button': isDisabled,
                                        [`qa-cmds-calendar-cell-${year}-${toHumanMonth(month)}-${day}`]: true,
                                    })}>
                                    <button
                                        type="button"
                                        disabled={isDisabled}
                                        tabIndex={
                                            (keyboardSelected === null && isVisibleFirstDate) || isKeyboardSelected
                                                ? 0
                                                : -1
                                        }
                                        className={classNames({
                                            'cmds-calendar__day-button': true,
                                            'is-first-visible-day': isVisibleFirstDate,
                                            'is-keyboard-active':
                                                (isKeyboardSelected || shouldKeyboardSelectFirstDay) && !isDisabled,
                                            [`js-cmds-calendar-month-${toHumanMonth(month)}`]: true,
                                            [`js-cmds-calendar-day-${day}`]: true,
                                            'is-within-date-range': isWithinRange && !isDisabled,
                                            'is-selected-start-date': isSelectedStartDate && !isDisabled,
                                            'is-selected-end-date': isSelectedEndDate && !isDisabled,
                                            'is-current-selected-date':
                                                isCurrentlySelectedDate && !isDisabled && type !== 'multi-date',
                                            [`qa-cmds-calendar-${year}-${toHumanMonth(month)}-${day}`]: true,
                                        })}
                                        onClick={() => {
                                            onClickDate({day, month, year});
                                        }}
                                        onKeyDown={
                                            !isDisabled ? onNavigateKeys({day, month, year, daysInMonth}) : () => {}
                                        }>
                                        {day}
                                    </button>
                                </td>
                            );
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export {CalendarGrid};

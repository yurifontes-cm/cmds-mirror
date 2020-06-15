import React from 'react';
import classNames from 'classnames';
import {CalendarGridDayHeadings} from './CalendarGridDayHeadings';
import {isSelectedDate, isDisabledDate, isKeyboardSelectedDate, toHumanMonth} from './CalendarUtils';

import {DateType} from './Calendar';

interface CalendarRow extends DateType {
    // a sibling month is a month that is not the current month
    siblingMonth?: boolean;
}

export interface KeyDateInformation extends DateType {
    daysInMonth: number;
}

interface CalendarGridProps {
    // an array of arrays
    calendar: CalendarRow[][];
    // there might be nothing selected
    selectedYear?: number;
    selectedDay?: number;
    selectedMonth?: number;
    daysInMonth: number;
    keyboardSelected?: DateType | null;
    // an object showing what days before a date should be disabled
    disabledDatesBefore?: DateType;
    // an object showing what days after a date should be disabled
    disabledDatesAfter?: DateType;
    // what happens when you click on a button
    onClickDate: (date: DateType) => void;
    // what happens when you hit a key while a button is focused
    onNavigateKeys: (date: KeyDateInformation) => (event: React.KeyboardEvent) => void;
}

/**
 * Renders a series of buttons in rows, we can calculate height based on the size of a button and the number of rows
 */
const CalendarGrid = ({keyboardSelected, disabledDatesBefore, daysInMonth, disabledDatesAfter, selectedYear, selectedDay, selectedMonth, calendar, onClickDate, onNavigateKeys}: CalendarGridProps) => {

    return (
        <table role="presentation" className="cmds-calendar__grid">
            <thead>
                <CalendarGridDayHeadings />
            </thead>
            <tbody>
                {calendar.map((row, calendarIndex) => (
                    <tr key={calendarIndex}>
                        {row.map(({day, month, year, siblingMonth}: CalendarRow, rowIndex: number) => {

                            const isCurrentlySelectedDate = isSelectedDate({
                                day,
                                month,
                                year,
                            }, {day: selectedDay, month: selectedMonth, year: selectedYear});

                            const isKeyboardSelected = isKeyboardSelectedDate({
                                day,
                                month,
                                year,
                            }, keyboardSelected);

                            const isDisabled = isDisabledDate({day, month, year}, disabledDatesBefore, disabledDatesAfter)

                            return (siblingMonth ? (
                                <td key={rowIndex} />
                            ) : (
                                <td key={rowIndex}>
                                    <button
                                        disabled={isDisabled}
                                        tabIndex={-1}
                                        className={classNames(
                                            {
                                                'cmds-calendar__day-button': true,
                                                'is-keyboard-active': isKeyboardSelected && !isDisabled,
                                                [`js-cmds-calendar-month-${toHumanMonth(month)}`]: true,
                                                [`js-cmds-calendar-day-${day}`]: true,
                                                'is-current-selected-date': isCurrentlySelectedDate && !isDisabled,
                                                [`qa-cmds-calendar-${year}-${toHumanMonth(month)}-${day}`]: true,
                                            },
                                        )}
                                        onClick={() => {
                                            onClickDate({day, month, year});
                                        }}
                                        onKeyDown={onNavigateKeys({day, month, year, daysInMonth})}>
                                        {day}
                                    </button>
                                </td>
                            ))
                        }

                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export {CalendarGrid};
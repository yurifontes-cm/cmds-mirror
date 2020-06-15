import React, {useState, useEffect} from 'react';
import {
    isDisabledDate,
    createCalendarBase,
    toHumanMonth,
    getPreviousCalendarMonth,
    getNextCalendarMonth,
    getEnabledFirstDate,
} from './CalendarUtils';

import {DateType, KeyDown} from './Calendar';
import {KeyDateInformation} from './CalendarGrid';

interface YearMonth {
    year: number;
    month: number;
}

interface useCalendarKeysProps {
    id: string;
    disabledDatesBefore?: DateType;
    /** A date object day/month/year of dates to disable after */
    disabledDatesAfter?: DateType;
    onKeyboardUpdate: (date?: DateType) => void;
    /** Callback for any key press on the calendar buttons */
    onKeyDown: (keyData?: KeyDown) => void;
    calendarDate: YearMonth;
    currentlyVisibleCalendar: YearMonth;
    setCalendarDate: React.Dispatch<React.SetStateAction<YearMonth>>
}

const useCalendarKeys = ({id, onKeyDown, setCalendarDate, onKeyboardUpdate, currentlyVisibleCalendar, calendarDate, disabledDatesAfter, disabledDatesBefore}: useCalendarKeysProps) => {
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

    /**
     * Keyboard control for if the entire calendar is focused
     */
    const handleCalendarKeys = (event: React.KeyboardEvent) => {

        const {currentTarget, target, key} = event;

        if (['ArrowDown', 'ArrowUp'].includes(key)) {
            event.preventDefault();
        }

        if (currentTarget.isSameNode(target as HTMLElement) && key === 'ArrowDown') {

           const {month: visibleMonth, year: visibleYear} = currentlyVisibleCalendar;

           const newKeyboardCalendarDate = {
               day: 1,
               month: toHumanMonth(visibleMonth),
               year: visibleYear,
           }

           const verifiedKeyboardDate = getEnabledFirstDate(newKeyboardCalendarDate, disabledDatesBefore, disabledDatesAfter);

           if (!verifiedKeyboardDate) {
               return;
           }

           setKeyboardCalendarDate(verifiedKeyboardDate);
        }

    }

    useEffect(() => {

        if (keyboardCalendarDate !== null) {
            const focusCalendar = document.querySelector(`.js-calendar-${id}`) as HTMLElement;
            const focusableElement = focusCalendar.querySelector('.cmds-calendar__day-button.is-keyboard-active');

            if (focusableElement) {
                (focusableElement as HTMLElement).focus();
            }

        }
    }, [keyboardCalendarDate]);

    return {onNavigateKeys, keyboardCalendarDate, setKeyboardCalendarDate, handleCalendarKeys};
}

export {useCalendarKeys};
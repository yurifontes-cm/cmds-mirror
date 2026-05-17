import React, {useState, useEffect} from 'react';
import {createCalendarBase, toHumanMonth, getPreviousCalendarMonth, getNextCalendarMonth} from './CalendarUtils';

import {DateType, KeyDown} from './Calendar';
import {KeyDateInformation} from './CalendarGrid';

export interface YearMonth {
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
    setCalendarDate: React.Dispatch<React.SetStateAction<YearMonth>>;
}

const useCalendarKeys = ({
    id,
    onKeyDown,
    setCalendarDate,
    onKeyboardUpdate,
    currentlyVisibleCalendar,
    calendarDate,
}: useCalendarKeysProps) => {
    const [keyboardCalendarDate, setKeyboardCalendarDate] = useState<DateType | null>(null);

    const updateKeyboardDate = ({day: keyboardDay, month: keyboardMonth, year: keyboardYear}: DateType) => {
        const humanKeyboardMonth = toHumanMonth(keyboardMonth);

        onKeyboardUpdate({day: keyboardDay, month: humanKeyboardMonth, year: keyboardYear});

        setKeyboardCalendarDate({
            year: keyboardYear,
            month: humanKeyboardMonth,
            day: keyboardDay,
        });
    };

    const onNavigateKeys =
        ({day: navigateDay, month: navigateMonth, year: navigateYear, daysInMonth}: KeyDateInformation) =>
        (event: React.KeyboardEvent) => {
            const {key} = event;

            const humanNavigatedDate = {day: navigateDay, month: toHumanMonth(navigateMonth), year: navigateYear};

            onKeyDown({...humanNavigatedDate, key});

            // prevent scroll
            if (
                ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End'].includes(key)
            ) {
                event.preventDefault();
            }

            const arrowControls: {[key: string]: number} = {
                ArrowUp: navigateDay - 7,
                ArrowDown: navigateDay + 7,
                ArrowLeft: navigateDay - 1,
                ArrowRight: navigateDay + 1,
                PageUp: -1,
                PageDown: 32,
                Home: 1,
                End: daysInMonth,
            };

            if (!arrowControls.hasOwnProperty(key)) {
                return;
            }

            const updateCandidate = arrowControls[key];

            if (updateCandidate <= 0) {
                const previousCalendarMonth = getPreviousCalendarMonth(calendarDate);

                setCalendarDate(previousCalendarMonth);

                const createCalendar = createCalendarBase({weekNumbers: true});

                const previousCalendarDay = createCalendar({
                    month: previousCalendarMonth.month,
                    year: previousCalendarMonth.year,
                }).filter((calendarDay) => !calendarDay.siblingMonth).length;

                updateKeyboardDate({
                    month: previousCalendarMonth.month,
                    year: previousCalendarMonth.year,
                    day: previousCalendarDay,
                });
                return;
            }

            if (updateCandidate > daysInMonth) {
                const nextCalendarMonth = getNextCalendarMonth(calendarDate);

                setCalendarDate(nextCalendarMonth);

                const keyboardDate = {
                    month: nextCalendarMonth.month,
                    year: nextCalendarMonth.year,
                    day: 1,
                };

                updateKeyboardDate(keyboardDate);
                return;
            }

            if (updateCandidate > 0 && updateCandidate <= daysInMonth) {
                const keyboardDate = {
                    month: navigateMonth,
                    year: navigateYear,
                    day: updateCandidate,
                };

                updateKeyboardDate(keyboardDate);
                return;
            }
        };

    /**
     * Keyboard control for if the entire calendar is focused
     */
    const handleCalendarKeys = (event: React.KeyboardEvent) => {
        const {key} = event;

        if (['ArrowDown', 'ArrowUp'].includes(key)) {
            event.preventDefault();
        }

        const hasHitTabFromNextArrowButton =
            key === 'Tab' &&
            !event.shiftKey &&
            document.activeElement &&
            document.activeElement?.classList.contains('cmds-calendar__nav-button-next');

        if (keyboardCalendarDate === null && hasHitTabFromNextArrowButton) {
            const {month: visibleMonth, year: visibleYear} = currentlyVisibleCalendar;

            const newKeyboardCalendarDate = {
                day: 1,
                month: toHumanMonth(visibleMonth),
                year: visibleYear,
            };

            setKeyboardCalendarDate(newKeyboardCalendarDate);
        }
    };

    useEffect(() => {
        if (keyboardCalendarDate !== null) {
            const focusCalendar = document.querySelector(`.js-calendar-${id}`) as HTMLElement;

            const {activeElement} = document;

            const focusableElement = focusCalendar.querySelector('.cmds-calendar__day-button.is-keyboard-active');

            // double check we're not stealing focus from an input
            const isInputElement = activeElement?.tagName.toLowerCase() === 'input';

            if (focusableElement && !isInputElement) {
                (focusableElement as HTMLElement).focus();
            }
        }
    }, [keyboardCalendarDate]);

    return {onNavigateKeys, keyboardCalendarDate, setKeyboardCalendarDate, handleCalendarKeys};
};

export {useCalendarKeys};

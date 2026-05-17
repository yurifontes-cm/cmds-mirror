import {monthMinMax} from './monthMinMax';
import {DateTime} from 'luxon';

/**
 * Calculates the number of days in a month
 *
 * @param  {Number} year  Year
 * @param  {Number} month Month [0-11]
 * @return {Number}       Length of the month
 */
export const getDaysInMonth = (year: number, month: number): number => new Date(year, month + 1, 0).getDate();

export interface DateObject {
    year: number;
    month: number;
    day: number;
    weekDay?: number;
    siblingMonth?: boolean;
}

/**
 * Calculates the week number for a given date
 *
 * @param  {Object} date Date object
 * @return {Number}      Week number
 */
export const calculateWeekNumber = (date: DateObject): number => {
    // Creates the requested date
    const current = new Date(Date.UTC(date.year, date.month, date.day, 0, 0, 0, 0));

    // Create a copy of the object
    const target = new Date(current.valueOf());

    // ISO week date weeks start on monday so correct the day number
    const dayNr = (current.getUTCDay() + 6) % 7;

    // ISO 8601 states that week 1 is the week with the first thursday of that
    // year. Set the target date to the thursday in the target week.
    target.setUTCDate(target.getUTCDate() - dayNr + 3);

    // Store the millisecond value of the target date
    const firstThursday = target.valueOf();

    // Set the target to the first thursday of the year

    // First set the target to january first
    target.setUTCMonth(0, 1);

    // Not a thursday? Correct the date to the next thursday
    if (target.getUTCDay() !== 4) {
        target.setUTCMonth(0, 1 + ((4 - target.getUTCDay() + 7) % 7));
    }

    // The weeknumber is the number of weeks between the  first thursday of the
    // year and the thursday in the target week.
    // 604800000 = 7 * 24 * 3600 * 1000
    return 1 + Math.ceil((firstThursday - Number(target)) / 604800000);
};

/**
 * Checks if a date is selected
 *
 * @param  {Object}  date Date object
 * @return {Boolean}      Selected status of the date
 */

// export const isDateSelected = (date: DateObject): boolean => {
export function isDateSelected(this: any, date: DateObject): boolean {
    if (date.year === this.startDate.year && date.month === this.startDate.month && date.day === this.startDate.day) {
        return true;
    } else if (this.endDate) {
        if (date.year === this.startDate.year && date.month === this.startDate.month && date.day < this.startDate.day) {
            return false;
        } else if (
            date.year === this.endDate.year &&
            date.month === this.endDate.month &&
            date.day > this.endDate.day
        ) {
            return false;
        } else if (date.year === this.startDate.year && date.month < this.startDate.month) {
            return false;
        } else if (date.year === this.endDate.year && date.month > this.endDate.month) {
            return false;
        } else if (date.year < this.startDate.year) {
            return false;
        } else if (date.year > this.endDate.year) {
            return false;
        }
        return true;
    }
    return false;
}

export const generateCalendarTableArray = (calendar: []) => {
    const rowArray = Array.from({length: calendar.length / 7}).map((row, rowIndex) => {
        const start = rowIndex * 7;
        const end = start + 7;

        return calendar.slice(start, end);
    });

    return rowArray;
};

export const getLastDayIndex = (dayArray: any) => {
    const foundLastDayIndex = dayArray.findIndex((item: any) => item.day === 1);

    const lastDayIndex = foundLastDayIndex === -1 ? dayArray.length - 1 : foundLastDayIndex - 1;

    return dayArray[lastDayIndex].day;
};

interface Calendar {}
const createCalendarBase =
    ({startDate = 0, weekNumbers = 0, weekStart = 0}) =>
    ({year, month}: {year: number; month: number}) => {
        // eslint-disable-next-line
    var date = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));

        year = date.getUTCFullYear();
        month = date.getUTCMonth();

        const calendar = [];
        const firstDay = date.getUTCDay();
        const firstDate = -((7 - weekStart + firstDay) % 7);
        const lastDate = getDaysInMonth(year, month);
        const lastDay = (lastDate - firstDate) % 7;
        const lastDatePreviousMonth = getDaysInMonth(year, month - 1);

        let currentDay,
            currentDate,
            currentDateObject,
            currentWeekNumber = null,
            otherMonth,
            otherYear;

        const max = lastDate - firstDate + (lastDay !== 0 ? 7 - lastDay : 0) + firstDate;

        // eslint-disable-next-line
    for (let i = firstDate; i < max; i++) {
            currentDate = i + 1;
            currentDay = ((i < 1 ? 7 + i : i) + firstDay) % 7;

            const isCurrentDateOutOfBounds = currentDate < 1 || currentDate > lastDate;

            // determine the sibling months
            if (isCurrentDateOutOfBounds) {
                if (currentDate < 1) {
                    otherMonth = month - 1;
                    otherYear = year;
                    // eslint-disable-next-line
                if (otherMonth < 0) {
                        otherMonth = 11;
                        // eslint-disable-next-line
                    otherYear--;
                    }
                    currentDate = lastDatePreviousMonth + currentDate;
                } else if (currentDate > lastDate) {
                    otherMonth = month + 1;
                    otherYear = year;
                    // eslint-disable-next-line
                if (otherMonth > 11) {
                        otherMonth = 0;
                        // eslint-disable-next-line
                    otherYear++;
                    }
                    currentDate = i - lastDate + 1;
                }
                currentDateObject = {
                    day: currentDate,
                    weekDay: currentDay,
                    month: otherMonth,
                    year: otherYear,
                    siblingMonth: true,
                };
            } else {
                // is not a sibling month
                currentDateObject = {
                    day: currentDate,
                    weekDay: currentDay,
                    // eslint-disable-next-line
                month: month,
                    // eslint-disable-next-line
                year: year,
                };
            }

            if (currentDateObject && weekNumbers) {
                if (currentWeekNumber === null) {
                    currentWeekNumber = calculateWeekNumber(currentDateObject as any);
                } else if (currentDay === 1 && currentWeekNumber === 52) {
                    currentWeekNumber = 1;
                } else if (currentDay === 1) {
                    // eslint-disable-next-line
                currentWeekNumber++;
                }
                (currentDateObject as any).weekNumber = currentWeekNumber;
            }

            if (currentDateObject && startDate) {
                (currentDateObject as any).selected = isDateSelected(currentDateObject as any);
            }

            calendar.push(currentDateObject);
        }

        return calendar;
    };

export {createCalendarBase};

export const months = [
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

export const daysList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const displayDate = (date: number) => {
    // safe guard for when `date` is undefined
    if (date === null) {
        return;
    }

    // eslint-disable-next-line
    return date.toString().padStart(2, '0');
};

export const getCalDetails = (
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

export const datesAreOnSameDay = (first: Date, second: Date) =>
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate();

export const checkIfNan = (val: string) => {
    return isNaN(parseInt(val, 10)) ? 0 : parseInt(val, 10);
};

export type DisableDateTypes = {
    past?: {
        year: string;
        month: string;
        day: string;
    };
    future?: {
        year: string;
        month: string;
        day: string;
    };
};

// eslint-disable-next-line
export const checkDisabledDate = (disableDates: DisableDateTypes, jsSelectedDate: Date) => {
    if (disableDates) {
        if (disableDates.past) {
            const jsDisablePastDate = new Date(
                parseInt(disableDates.past.year, 10),
                parseInt(disableDates.past.month, 10) - 1,
                parseInt(disableDates.past.day, 10)
            );

            const jsDisablePastDateOn = new Date(
                parseInt(disableDates.past.year, 10),
                parseInt(disableDates.past.month, 10) - 1,
                parseInt(disableDates.past.day, 10) - 1
            );

            // when the selected date is on the disablePastDate
            if (datesAreOnSameDay(jsDisablePastDateOn, jsSelectedDate)) {
                return 'disabledPastOn';
            }

            // when the selected date is before the disablePastDate
            if (jsDisablePastDate > jsSelectedDate) {
                return 'disabledPastBefore';
            }
        }

        // if disabled future date is passed
        if (disableDates.future) {
            const jsDisableFutureDate = new Date(
                parseInt(disableDates.future.year, 10),
                parseInt(disableDates.future.month, 10) - 1,
                parseInt(disableDates.future.day, 10)
            );

            const jsDisableFutureDateOn = new Date(
                parseInt(disableDates.future.year, 10),
                parseInt(disableDates.future.month, 10) - 1,
                parseInt(disableDates.future.day, 10) + 1
            );

            // when the selected date is on the disableFutureDate
            if (datesAreOnSameDay(jsDisableFutureDateOn, jsSelectedDate)) {
                return 'disabledFutureOn';
            }

            // when the selected date is after the disableFutureDate
            if (jsDisableFutureDate < jsSelectedDate) {
                return 'disabledFutureBefore';
            }
        }
    }
};

type DisableValueTypes =
    | 'disabledPastOn'
    | 'disabledPastBefore'
    | 'disabledFutureOn'
    | 'disabledFutureBefore'
    | 'default';

// set either .is-selected or .is-current in the button
export const isSetDate =
    (disableDates: any, cal: any) =>
    ({day, month, year}: {day: number; month: number; year: number}, isCurrent: boolean) => {
        const {currentDate, currentMonth, currentYear, selectedDate, selectedMonth, selectedYear} = cal;

        const jsSelectedDate = new Date(selectedYear, selectedMonth, selectedDate as any);
        const disabledDateState = checkDisabledDate(disableDates as any, jsSelectedDate);

        const disableDateValues = {
            // eslint-disable-next-line
            disabledPastOn: () => {
                if (disableDates && disableDates.past) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === parseInt(disableDates.past.day, 10) &&
                              month === parseInt(disableDates.past.month, 10) - 1 &&
                              year === parseInt(disableDates.past.year, 10);
                }
            },
            // eslint-disable-next-line
            disabledPastBefore: () => {
                if (disableDates && disableDates.past) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === (selectedDate as any) + 7 && month === selectedMonth && year === selectedYear;
                }
            },
            // eslint-disable-next-line
            disabledFutureOn: () => {
                if (disableDates && disableDates.future) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === parseInt(disableDates.future.day, 10) &&
                              month === parseInt(disableDates.future.month, 10) - 1 &&
                              year === parseInt(disableDates.future.year, 10);
                }
            },
            // eslint-disable-next-line
            disabledFutureBefore: () => {
                if (disableDates && disableDates.future) {
                    return isCurrent
                        ? currentDate === day && currentMonth === month && currentYear === year
                        : day === (selectedDate as any) - 7 && month === selectedMonth && year === selectedYear;
                }
            },
            default: () => {
                return isCurrent
                    ? currentDate === day && currentMonth === month && currentYear === year
                    : selectedDate === day && selectedMonth === month && selectedYear === year;
            },
        };

        const getDisableDateVal = (val: DisableValueTypes) => disableDateValues[val] || disableDateValues.default;

        return getDisableDateVal(disabledDateState as any)();
    };

export const getJsDate = (year: string, month: string, day: string) =>
    DateTime.fromFormat(`${year}-${month}-${day}`, 'yyyy-MM-dd').toJSDate();

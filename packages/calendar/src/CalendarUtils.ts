import {minMax} from '@cm-utils/min-max';
import {DateType} from './Calendar';
import {getDateDifferential} from '@cm-utils/get-date-differential';
import {getDaysInMonth} from '@cm-utils/get-days-in-month';
import {DateTime} from 'luxon';

export interface DateObject extends DateType {
    weekDay?: number;
    siblingMonth?: boolean;
    weekNumber?: number;
}

export const isDisabledDate = (
    {day, month, year}: DateType,
    disabledDatesBefore?: DateType,
    disabledDatesAfter?: DateType
): boolean => {
    const disabledDateBeforeDifference = disabledDatesBefore
        ? getDateDifferential({
              comparisonDateA: {
                  day,
                  month,
                  year,
              },
              comparisonDateB: disabledDatesBefore,
          })
        : 0;

    const disabledDateAfterDifference = disabledDatesAfter
        ? getDateDifferential({
              comparisonDateA: {
                  day,
                  month,
                  year,
              },
              comparisonDateB: disabledDatesAfter,
          })
        : 0;

    // is the date after the disable date - return true
    if (disabledDateBeforeDifference < 0) {
        return true;
    }

    // is the date before the disabled date - return true
    if (disabledDateAfterDifference > 0) {
        return true;
    }

    return false;
};

export const getEnabledFirstDate = (
    {day, month, year}: DateType,
    disabledDatesBefore?: DateType,
    disabledDatesAfter?: DateType
) => {
    // if it's not disabled return the date
    if (!isDisabledDate({day, month, year}, disabledDatesBefore, disabledDatesAfter)) {
        return {day, month, year};
    }

    // This is assuming that we don't disable all dates
    if (disabledDatesBefore && !disabledDatesAfter) {
        return disabledDatesBefore;
    }

    if (disabledDatesAfter && !disabledDatesBefore) {
        return disabledDatesAfter;
    }

    // if they disable all, don't do anything
    return null;
};

export const isSelectedDate = (
    {day, month, year}: DateType,
    {day: selectedDay, month: selectedMonth, year: selectedYear}: Partial<DateType>
): boolean => {
    return selectedYear === year && selectedMonth === month && selectedDay === day;
};

export const isKeyboardSelectedDate = (
    {day, month, year}: DateType,
    keyboardSelected: Partial<DateType> | null | undefined
): boolean => {
    if (keyboardSelected === null || keyboardSelected === undefined) {
        return false;
    }

    if (keyboardSelected.day === day && keyboardSelected.month === month && keyboardSelected.year === year) {
        return true;
    }

    return false;
};

export const daysList = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface CalendarItem {
    day: number;
    weekDay: number;
    month: number;
    year: number;
    siblingMonth?: boolean;
    weekNumber?: number;
}

export const generateCalendarTableArray = (calendar: CalendarItem[]) => {
    const rowArray = Array.from({length: calendar.length / 7}).map((row, rowIndex) => {
        const start = rowIndex * 7;
        const end = start + 7;

        return calendar.slice(start, end);
    });

    return rowArray;
};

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

interface CalendarBase {
    weekNumbers?: boolean;
    weekStart?: number;
}

interface CreateCalender {
    year: number;
    month: number;
}

export const createCalendarBase =
    ({weekNumbers = false, weekStart = 0}: CalendarBase) =>
    ({year, month}: CreateCalender) => {
        const date = new Date(Date.UTC(year, month, 1, 0, 0, 0, 0));

        year = date.getUTCFullYear();
        month = date.getUTCMonth();

        const calendar = [];
        const firstDay = date.getUTCDay();
        const firstDate = -((7 - weekStart + firstDay) % 7);
        const lastDate = getDaysInMonth({year, month: month + 1});
        const lastDay = (lastDate - firstDate) % 7;
        const lastDatePreviousMonth = getDaysInMonth({year, month});

        let currentDay;
        let currentDate;
        let currentDateObject;
        let currentWeekNumber = null;
        let otherMonth;
        let otherYear;

        const max = lastDate - firstDate + (lastDay !== 0 ? 7 - lastDay : 0) + firstDate;

        for (let i = firstDate; i < max; i += 1) {
            currentDate = i + 1;
            currentDay = ((i < 1 ? 7 + i : i) + firstDay) % 7;

            const isCurrentDateOutOfBounds = currentDate < 1 || currentDate > lastDate;

            // determine the sibling months
            if (isCurrentDateOutOfBounds) {
                if (currentDate < 1) {
                    otherMonth = month - 1;
                    otherYear = year;
                    // eslint-disable-next-line max-depth
                    if (otherMonth < 0) {
                        otherMonth = 11;
                        otherYear -= 1;
                    }
                    currentDate = lastDatePreviousMonth + currentDate;
                } else if (currentDate > lastDate) {
                    otherMonth = month + 1;
                    otherYear = year;

                    // eslint-disable-next-line max-depth
                    if (otherMonth > 11) {
                        otherMonth = 0;
                        otherYear += 1;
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
                    month,
                    year,
                };
            }

            if (currentDateObject && weekNumbers) {
                if (currentWeekNumber === null) {
                    currentWeekNumber = calculateWeekNumber(currentDateObject as DateObject);
                } else if (currentDay === 1 && currentWeekNumber === 52) {
                    currentWeekNumber = 1;
                } else if (currentDay === 1) {
                    currentWeekNumber += 1;
                }
                (currentDateObject as DateObject).weekNumber = currentWeekNumber;
            }

            calendar.push(currentDateObject);
        }

        return calendar;
    };

export const toHumanMonth = (month: number) => month + 1;

export const toJsMonth = (month: number) => month - 1;

export const getInitialCalendar = ({month, year}: {month?: number; year?: number}) => {
    const today = new Date();

    const calendarMonth = month === undefined ? today.getUTCMonth() : toJsMonth(month);

    return {
        year: year || today.getUTCFullYear(),
        month: calendarMonth,
    };
};

export const convertDateObjectToJsDate = (dateObject?: DateType) => {
    if (dateObject === undefined) {
        return dateObject;
    }

    return {
        year: dateObject.year,
        month: toJsMonth(dateObject.month),
        day: dateObject.day,
    };
};

export const convertKeyboardDateToJsDate = (dateObject?: DateType | null) => {
    if (dateObject === null || dateObject === undefined) {
        return dateObject;
    }

    return {
        year: dateObject.year,
        month: toJsMonth(dateObject.month),
        day: dateObject.day,
    };
};

interface YearMonth {
    month: number;
    year: number;
}

export const monthMinMax = minMax(0, 11);

export const getPreviousCalendarMonth = ({month, year}: YearMonth): YearMonth => {
    const previousMonth = monthMinMax(month - 1);
    const previousYear = previousMonth === 11 ? year - 1 : year;

    return {
        year: previousYear,
        month: previousMonth,
    };
};

export const getNextCalendarMonth = ({month, year}: YearMonth): YearMonth => {
    const nextMonth = monthMinMax(month + 1);
    const nextYear = nextMonth === 0 ? year + 1 : year;

    return {
        year: nextYear,
        month: nextMonth,
    };
};

export const generateCalendars = ({month, year}: YearMonth) => {
    const previousCalendarMonth = getPreviousCalendarMonth({month, year});
    const nextCalendarMonth = getNextCalendarMonth({month, year});

    const monthAfterNextCalendarMonth = getNextCalendarMonth({month: month + 1, year: year + 1});

    const createCalendar = createCalendarBase({weekNumbers: true});
    const currentCalendar = createCalendar({month, year});

    const nextCalendar = createCalendar({year: nextCalendarMonth.year, month: nextCalendarMonth.month});
    const previousCalendar = createCalendar({year: previousCalendarMonth.year, month: previousCalendarMonth.month});

    const monthAfterNextCalendar = createCalendar({
        year: monthAfterNextCalendarMonth.year,
        month: monthAfterNextCalendarMonth.month,
    });

    // we are generating all of these for animation in the future. Otherwise we'd just generate what you can see
    return [
        {
            dayRows: generateCalendarTableArray(previousCalendar as CalendarItem[]),
            month: previousCalendarMonth.month,
            year: previousCalendarMonth.year,
            daysInMonth: getDaysInMonth({year: previousCalendarMonth.year, month: previousCalendarMonth.month + 1}),
        },
        {
            dayRows: generateCalendarTableArray(currentCalendar as CalendarItem[]),
            month,
            year,
            daysInMonth: getDaysInMonth({year, month: month + 1}),
        },
        {
            dayRows: generateCalendarTableArray(nextCalendar as CalendarItem[]),
            month: nextCalendarMonth.month,
            year: nextCalendarMonth.year,
            daysInMonth: getDaysInMonth({year: nextCalendarMonth.year, month: nextCalendarMonth.month + 1}),
        },
        {
            dayRows: generateCalendarTableArray(monthAfterNextCalendar as CalendarItem[]),
            month: monthAfterNextCalendarMonth.month,
            year: monthAfterNextCalendarMonth.year,
            daysInMonth: getDaysInMonth({
                year: monthAfterNextCalendarMonth.year,
                month: monthAfterNextCalendarMonth.month + 1,
            }),
        },
    ];
};

export const padDate = (num: number): string => {
    return `${num}`.padStart(2, '0');
};

export interface SimpleDateObject {
    day: number;
    month: number;
    year: number;
}

export const convertISOStringToDateObject = (dateString: string): SimpleDateObject => {
    // we are assuming ISO string here for the time being, the function is named as though it could be anything
    const luxonObj = DateTime.fromISO(dateString.trim()).toObject();

    const {day, month, year} = luxonObj as SimpleDateObject;

    return {day, month, year};
};

export const convertDateObjectToISOString = (dateObject: SimpleDateObject): string => {
    const {day, month, year} = dateObject;

    const newISOString = `${year}-${padDate(month)}-${padDate(day)}`;

    return newISOString;
};

export const getDefaultDate = () => {
    const now = DateTime.now();

    const {day, month, year} = now;

    return {
        dateObject: {day, month, year},
        dateString: now.toISODate(),
    };
};

export const isISOStringValid = (dateString: string) => {
    if (dateString === undefined || dateString.length !== 10) {
        return false;
    }

    const luxonObj = DateTime.fromISO(dateString);

    return luxonObj.isValid;
};

interface Comparisons {
    disabledDatesBefore?: SimpleDateObject;
    disabledDatesAfter?: SimpleDateObject;
    disabledDatesBy?: (dateObj: SimpleDateObject) => boolean;
}
export const isDateDisabled = (dateObject: SimpleDateObject, comparisons: Comparisons) => {
    const {disabledDatesBefore, disabledDatesAfter, disabledDatesBy} = comparisons;

    const luxonDateString = DateTime.fromObject(dateObject);

    const luxonDisabledBeforeDate =
        disabledDatesBefore === undefined ? undefined : DateTime.fromObject(disabledDatesBefore);

    const luxonDisabledAfterDate =
        disabledDatesAfter === undefined ? undefined : DateTime.fromObject(disabledDatesAfter);

    // the date has been passed through and the string passed is before the disabled before date
    if (luxonDisabledBeforeDate && luxonDateString < luxonDisabledBeforeDate) {
        return true;
    }

    // the date has been passed through and the string passed is after the disabled after date
    if (luxonDisabledAfterDate && luxonDateString > luxonDisabledAfterDate) {
        return true;
    }

    if (disabledDatesBy) {
        return disabledDatesBy(dateObject);
    }

    return false;
};

export const getViewportData = (
    popupElement: HTMLDivElement,
    triggerElement: HTMLDivElement,
    buffers = {top: 24, bottom: 48, left: 0, right: 0}
) => {
    const popupDimensions = popupElement.getBoundingClientRect();

    const triggerDimensions = triggerElement.getBoundingClientRect();

    const {top: triggerTop, left: triggerLeft, right: triggerRight, height: triggerHeight} = triggerDimensions;

    const {height: popupHeight, width: popupWidth} = popupDimensions;

    const viewportHeight = window.innerHeight;

    const viewportWidth = window.innerWidth;

    // the available space needed to render upward
    const pixelsRequiredToOpenTop = triggerTop - popupHeight + buffers.top;

    // available space needed to render downward
    const pixelsRequiredToOpenBottom = triggerTop + popupHeight + buffers.bottom;

    // the available space needed to render in the left direction
    const pixelsRequiredToOpenLeft = triggerRight - popupWidth + buffers.left;

    // the available space needed to render in the right direction
    const pixelsRequiredToOpenRight = triggerLeft + popupWidth + buffers.right;

    const hasSpaceRight = pixelsRequiredToOpenRight < viewportWidth;

    const hasSpaceTop = pixelsRequiredToOpenTop > 0;

    const hasSpaceLeft = pixelsRequiredToOpenLeft > 0;

    const hasSpaceBottom = pixelsRequiredToOpenBottom <= viewportHeight;

    const viewportDetails = {
        hasSpaceTop,
        hasSpaceRight,
        hasSpaceBottom,
        hasSpaceLeft,
        triggerTop,
        triggerLeft,
        triggerHeight,
        popupWidth,
        popupHeight,
        pixelsRequiredToOpenTop,
        pixelsRequiredToOpenBottom,
        pixelsRequiredToOpenLeft,
        pixelsRequiredToOpenRight,
        viewportWidth,
        viewportHeight,
    };

    return viewportDetails;
};

export const getViewportDirection = (
    popupElement: HTMLElement | null,
    triggerElement: HTMLElement | null,
    collisionBuffer = 48
) => {
    if (!popupElement || !triggerElement) {
        return null;
    }

    const boundingClientRect = popupElement.getBoundingClientRect();

    const pickerDimensions = triggerElement.getBoundingClientRect();

    const {height} = boundingClientRect;

    const {top: calendarPickerTop, width: calendarPickerWidth} = pickerDimensions;

    const viewportBottom = window.innerHeight;

    const availableSpaceTop = calendarPickerTop - height + collisionBuffer;

    const availableSpaceBottom = calendarPickerTop + height + collisionBuffer;

    const isOutOfBoundsTop = availableSpaceTop < 0;

    const isOutOfBoundsBottom = viewportBottom < availableSpaceBottom;

    const shouldOpenBottom = (isOutOfBoundsTop && isOutOfBoundsBottom) || !isOutOfBoundsBottom;

    const direction = shouldOpenBottom ? 'bottom' : 'top';

    return direction;
};

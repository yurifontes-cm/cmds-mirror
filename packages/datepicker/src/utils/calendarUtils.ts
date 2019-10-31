/**
 * Calculates the number of days in a month
 *
 * @param  {Number} year  Year
 * @param  {Number} month Month [0-11]
 * @return {Number}       Length of the month
 */
export const getDaysInMonth = (year: number, month: number): number => new Date(year, month + 1, 0).getDate();

interface DateObject {
    year: number;
    month: number;
    day: number;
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
export const isDateSelected = (date: DateObject): boolean => {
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
};

export const generateCalendarTableArray = (calendar) => {
    // console.log('calendar', calendar);
    const rowArray = Array.from({length: calendar.length / 7}).map((row, rowIndex) => {
        const start = rowIndex * 7;
        const end = start + 7;

        return calendar.slice(start, end);
    });

    return rowArray;
};

export const getLastDayIndex = (dayArray) => {
    //const foundLastDayIndex = dayArray.findIndex((item, index) => (item.day === 1 ? index - 1 : false));
    const foundLastDayIndex = dayArray.findIndex((item, index) => item.day === 1);

    // console.log(what, dayArray);
    // console.log(what, foundLastDayIndex);

    const lastDayIndex = foundLastDayIndex === -1 ? dayArray.length - 1 : foundLastDayIndex - 1;

    // console.log('====last day - ' + what, dayArray[lastDayIndex].day);

    return dayArray[lastDayIndex].day;
};

interface Calendar {}
const createCalendarBase = ({startDate = 0, weekNumbers, weekStart = 0}) => ({year, month}) => {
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

    for (let i = firstDate; i < max; i++) {
        currentDate = i + 1;
        currentDay = ((i < 1 ? 7 + i : i) + firstDay) % 7;

        const isCurrentDateOutOfBounds = currentDate < 1 || currentDate > lastDate;

        // determine the sibling months
        if (isCurrentDateOutOfBounds) {
            if (currentDate < 1) {
                otherMonth = month - 1;
                otherYear = year;
                if (otherMonth < 0) {
                    otherMonth = 11;
                    otherYear--;
                }
                currentDate = lastDatePreviousMonth + currentDate;
            } else if (currentDate > lastDate) {
                otherMonth = month + 1;
                otherYear = year;
                if (otherMonth > 11) {
                    otherMonth = 0;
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
                month: month,
                year: year,
            };
        }

        if (currentDateObject && weekNumbers) {
            if (currentWeekNumber === null) {
                currentWeekNumber = calculateWeekNumber(currentDateObject);
            } else if (currentDay === 1 && currentWeekNumber === 52) {
                currentWeekNumber = 1;
            } else if (currentDay === 1) {
                currentWeekNumber++;
            }
            currentDateObject.weekNumber = currentWeekNumber;
        }

        if (currentDateObject && startDate) {
            currentDateObject.selected = isDateSelected(currentDateObject);
        }

        calendar.push(currentDateObject);
    }

    return calendar;
};

export {createCalendarBase};

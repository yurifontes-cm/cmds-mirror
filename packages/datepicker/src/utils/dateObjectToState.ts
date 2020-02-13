import {monthMinMax} from './monthMinMax';
import {DateObject} from './calendarUtils';

export const dateObjectToState = (calendar: any, dateObject: DateObject) => {
    const today = new Date();
    const {year, month, day} = dateObject || {};

    const yearParsed = Number(year);
    const monthParsed = Number(month) - 1;
    const dayParsed = Number(day);

    const prevMonth = monthMinMax(monthParsed - 1);
    const prevYear = prevMonth === 11 ? yearParsed - 1 : yearParsed;

    const nextMonth = monthMinMax(monthParsed + 1);
    const nextYear = nextMonth === 0 ? yearParsed + 1 : yearParsed;

    const dateToState = {
        calendar: calendar({
            year: yearParsed,
            month: monthParsed,
        }),
        prevCalendar: calendar({
            year: prevYear,
            month: prevMonth,
        }),
        nextCalendar: calendar({
            year: nextYear,
            month: nextMonth,
        }),
        // selectedDate: {
        //     year: yearParsed,
        //     month: monthParsed,
        //     day: dayParsed,
        // },
        selectedDate: dayParsed,
        selectedMonth: monthParsed,
        selectedYear: yearParsed,
        dateValue: `${year}-${month}-${day}`,
        currentDate: 0,
        currentMonth: 0,
        currentYear: 0,
    };

    return dateObject
        ? dateToState
        : {
              calendar: calendar({
                  year: today.getUTCFullYear(),
                  month: today.getUTCMonth(),
              }),
              //   selectedDate: {},
              selectedDate: '',
              selectedMonth: today.getUTCMonth(),
              selectedYear: today.getUTCFullYear(),
              dateValue: '',
              prevCalendar: {},
              nextCalendar: {},
              currentDate: 0,
              currentMonth: 0,
              currentYear: 0,
          };
};
